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

export function getV1b3Key() {
  return ['v1b3'] as const
}

export function getPostV1b3ProjectsProjectIdWorkerMessagesMutationKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/WorkerMessages', 'POST'] as const
}

export function getPostV1b3ProjectsProjectIdWorkerMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['WorkerMessages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1b3.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['WorkerMessages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1b3.projects>['WorkerMessages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1b3.projects>['WorkerMessages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1b3ProjectsProjectIdWorkerMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1b3.projects(params).WorkerMessages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1b3ProjectsProjectIdWorkerMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['WorkerMessages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['WorkerMessages']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1b3.projects>['WorkerMessages']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1b3.projects>['WorkerMessages']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1b3ProjectsProjectIdWorkerMessagesMutationOptions<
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

export function getV1b3ProjectsProjectIdJobsQueryKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1b3', '/v1b3/projects/{projectId}/jobs', params, keyArgs] as const
}

export function getV1b3ProjectsProjectIdJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1b3ProjectsProjectIdJobsQueryKey>
  >({
    queryKey: getV1b3ProjectsProjectIdJobsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1b3ProjectsProjectIdJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1b3ProjectsProjectIdJobsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1b3ProjectsProjectIdJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1b3ProjectsProjectIdJobsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1b3ProjectsProjectIdJobsMutationKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/jobs', 'POST'] as const
}

export function getPostV1b3ProjectsProjectIdJobsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1b3.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1b3ProjectsProjectIdJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1b3.projects(params).jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1b3ProjectsProjectIdJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1b3ProjectsProjectIdJobsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1b3ProjectsProjectIdJobsJobIdQueryKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1b3', '/v1b3/projects/{projectId}/jobs/{jobId}', params, params2, keyArgs] as const
}

export function getV1b3ProjectsProjectIdJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1b3ProjectsProjectIdJobsJobIdQueryKey>
  >({
    queryKey: getV1b3ProjectsProjectIdJobsJobIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .jobs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1b3ProjectsProjectIdJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1b3ProjectsProjectIdJobsJobIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1b3ProjectsProjectIdJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1b3ProjectsProjectIdJobsJobIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1b3ProjectsProjectIdJobsJobIdMutationKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/jobs/{jobId}', 'PUT'] as const
}

export function getPutV1b3ProjectsProjectIdJobsJobIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1b3ProjectsProjectIdJobsJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1b3.projects(params).jobs(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1b3ProjectsProjectIdJobsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1b3ProjectsProjectIdJobsJobIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1b3ProjectsProjectIdJobsJobIdDebugGetConfigMutationKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/jobs/{jobId}/debug/getConfig', 'POST'] as const
}

export function getPostV1b3ProjectsProjectIdJobsJobIdDebugGetConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['debug']['getConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['debug']['getConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['debug']['getConfig']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['debug']['getConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1b3ProjectsProjectIdJobsJobIdDebugGetConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .jobs(params2)
        .debug.getConfig.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1b3ProjectsProjectIdJobsJobIdDebugGetConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['debug']['getConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1b3.projects>['jobs']
              >['debug']['getConfig']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['jobs']
            >['debug']['getConfig']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['jobs']
            >['debug']['getConfig']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1b3ProjectsProjectIdJobsJobIdDebugGetConfigMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1b3ProjectsProjectIdJobsJobIdDebugSendCaptureMutationKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/jobs/{jobId}/debug/sendCapture', 'POST'] as const
}

export function getPostV1b3ProjectsProjectIdJobsJobIdDebugSendCaptureMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['debug']['sendCapture']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1b3.projects>['jobs']
          >['debug']['sendCapture']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['debug']['sendCapture']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['debug']['sendCapture']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1b3ProjectsProjectIdJobsJobIdDebugSendCaptureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .jobs(params2)
        .debug.sendCapture.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1b3ProjectsProjectIdJobsJobIdDebugSendCapture<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['debug']['sendCapture']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1b3.projects>['jobs']
              >['debug']['sendCapture']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['jobs']
            >['debug']['sendCapture']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['jobs']
            >['debug']['sendCapture']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1b3ProjectsProjectIdJobsJobIdDebugSendCaptureMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1b3ProjectsProjectIdJobsJobIdMessagesQueryKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['messages']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/jobs/{jobId}/messages',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1b3ProjectsProjectIdJobsJobIdMessagesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['messages']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['messages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['messages']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['messages']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1b3ProjectsProjectIdJobsJobIdMessagesQueryKey>
  >({
    queryKey: getV1b3ProjectsProjectIdJobsJobIdMessagesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .jobs(params2)
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1b3ProjectsProjectIdJobsJobIdMessages<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['messages']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['messages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['messages']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdJobsJobIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['messages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1b3ProjectsProjectIdJobsJobIdMessagesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1b3ProjectsProjectIdJobsJobIdMessages<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['messages']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['messages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['messages']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdJobsJobIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['messages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1b3ProjectsProjectIdJobsJobIdMessagesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1b3ProjectsProjectIdJobsJobIdMetricsQueryKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['metrics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/jobs/{jobId}/metrics',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1b3ProjectsProjectIdJobsJobIdMetricsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['metrics']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['metrics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['metrics']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['metrics']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1b3ProjectsProjectIdJobsJobIdMetricsQueryKey>
  >({
    queryKey: getV1b3ProjectsProjectIdJobsJobIdMetricsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .jobs(params2)
        .metrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1b3ProjectsProjectIdJobsJobIdMetrics<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['metrics']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['metrics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['metrics']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdJobsJobIdMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['metrics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1b3ProjectsProjectIdJobsJobIdMetricsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1b3ProjectsProjectIdJobsJobIdMetrics<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['metrics']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['metrics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['metrics']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdJobsJobIdMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['metrics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1b3ProjectsProjectIdJobsJobIdMetricsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1b3ProjectsProjectIdJobsJobIdWorkItemsLeaseMutationKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/jobs/{jobId}/workItems:lease', 'POST'] as const
}

export function getPostV1b3ProjectsProjectIdJobsJobIdWorkItemsLeaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['workItems:lease']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['workItems:lease']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['workItems:lease']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['workItems:lease']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1b3ProjectsProjectIdJobsJobIdWorkItemsLeaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .jobs(params2)
        ['workItems:lease'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1b3ProjectsProjectIdJobsJobIdWorkItemsLease<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['workItems:lease']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['workItems:lease']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['workItems:lease']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1b3.projects>['jobs']>['workItems:lease']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1b3ProjectsProjectIdJobsJobIdWorkItemsLeaseMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1b3ProjectsProjectIdJobsJobIdWorkItemsReportStatusMutationKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/jobs/{jobId}/workItems:reportStatus', 'POST'] as const
}

export function getPostV1b3ProjectsProjectIdJobsJobIdWorkItemsReportStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1b3.projects>['jobs']
        >['workItems:reportStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1b3.projects>['jobs']
          >['workItems:reportStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1b3.projects>['jobs']
        >['workItems:reportStatus']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1b3.projects>['jobs']
        >['workItems:reportStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1b3ProjectsProjectIdJobsJobIdWorkItemsReportStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .jobs(params2)
        ['workItems:reportStatus'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1b3ProjectsProjectIdJobsJobIdWorkItemsReportStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1b3.projects>['jobs']
        >['workItems:reportStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1b3.projects>['jobs']
              >['workItems:reportStatus']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['jobs']
            >['workItems:reportStatus']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['jobs']
            >['workItems:reportStatus']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1b3ProjectsProjectIdJobsJobIdWorkItemsReportStatusMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1b3ProjectsProjectIdJobsAggregatedQueryKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1b3.projects>['jobs:aggregated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1b3', '/v1b3/projects/{projectId}/jobs:aggregated', params, keyArgs] as const
}

export function getV1b3ProjectsProjectIdJobsAggregatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs:aggregated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs:aggregated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1b3.projects>['jobs:aggregated']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs:aggregated']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1b3ProjectsProjectIdJobsAggregatedQueryKey>
  >({
    queryKey: getV1b3ProjectsProjectIdJobsAggregatedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        ['jobs:aggregated'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1b3ProjectsProjectIdJobsAggregated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs:aggregated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs:aggregated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs:aggregated']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdJobsAggregatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1b3.projects>['jobs:aggregated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1b3ProjectsProjectIdJobsAggregatedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1b3ProjectsProjectIdJobsAggregated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs:aggregated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs:aggregated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['jobs:aggregated']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdJobsAggregatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1b3.projects>['jobs:aggregated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1b3ProjectsProjectIdJobsAggregatedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1b3ProjectsProjectIdLocationsLocationWorkerMessagesMutationKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/locations/{location}/WorkerMessages', 'POST'] as const
}

export function getPostV1b3ProjectsProjectIdLocationsLocationWorkerMessagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['WorkerMessages']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['WorkerMessages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['WorkerMessages']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['WorkerMessages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1b3ProjectsProjectIdLocationsLocationWorkerMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .locations(params2)
        .WorkerMessages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1b3ProjectsProjectIdLocationsLocationWorkerMessages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['WorkerMessages']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1b3.projects>['locations']
              >['WorkerMessages']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['locations']
            >['WorkerMessages']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['locations']
            >['WorkerMessages']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1b3ProjectsProjectIdLocationsLocationWorkerMessagesMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1b3ProjectsProjectIdLocationsLocationFlexTemplatesLaunchMutationKey() {
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/flexTemplates:launch',
    'POST',
  ] as const
}

export function getPostV1b3ProjectsProjectIdLocationsLocationFlexTemplatesLaunchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1b3.projects>['locations']
        >['flexTemplates:launch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1b3.projects>['locations']
          >['flexTemplates:launch']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1b3.projects>['locations']
        >['flexTemplates:launch']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1b3.projects>['locations']
        >['flexTemplates:launch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1b3ProjectsProjectIdLocationsLocationFlexTemplatesLaunchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .locations(params2)
        ['flexTemplates:launch'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1b3ProjectsProjectIdLocationsLocationFlexTemplatesLaunch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1b3.projects>['locations']
        >['flexTemplates:launch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1b3.projects>['locations']
              >['flexTemplates:launch']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['locations']
            >['flexTemplates:launch']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['locations']
            >['flexTemplates:launch']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1b3ProjectsProjectIdLocationsLocationFlexTemplatesLaunchMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1b3ProjectsProjectIdLocationsLocationJobsQueryKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/jobs',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1b3ProjectsProjectIdLocationsLocationJobsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationJobsQueryKey>
  >({
    queryKey: getV1b3ProjectsProjectIdLocationsLocationJobsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .locations(params2)
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1b3ProjectsProjectIdLocationsLocationJobs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1b3ProjectsProjectIdLocationsLocationJobsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1b3ProjectsProjectIdLocationsLocationJobs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1b3ProjectsProjectIdLocationsLocationJobsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1b3ProjectsProjectIdLocationsLocationJobsMutationKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/locations/{location}/jobs', 'POST'] as const
}

export function getPostV1b3ProjectsProjectIdLocationsLocationJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1b3ProjectsProjectIdLocationsLocationJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .locations(params2)
        .jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1b3ProjectsProjectIdLocationsLocationJobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1b3ProjectsProjectIdLocationsLocationJobsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1b3ProjectsProjectIdLocationsLocationJobsJobIdQueryKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getV1b3ProjectsProjectIdLocationsLocationJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationJobsJobIdQueryKey>
  >({
    queryKey: getV1b3ProjectsProjectIdLocationsLocationJobsJobIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .locations(params2)
        .jobs(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1b3ProjectsProjectIdLocationsLocationJobsJobId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1b3ProjectsProjectIdLocationsLocationJobsJobIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1b3ProjectsProjectIdLocationsLocationJobsJobId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1b3ProjectsProjectIdLocationsLocationJobsJobIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1b3ProjectsProjectIdLocationsLocationJobsJobIdMutationKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}', 'PUT'] as const
}

export function getPutV1b3ProjectsProjectIdLocationsLocationJobsJobIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1b3ProjectsProjectIdLocationsLocationJobsJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .locations(params2)
        .jobs(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1b3ProjectsProjectIdLocationsLocationJobsJobId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1b3ProjectsProjectIdLocationsLocationJobsJobIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugGetConfigMutationKey() {
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/debug/getConfig',
    'POST',
  ] as const
}

export function getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugGetConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['debug']['getConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['debug']['getConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['debug']['getConfig']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['debug']['getConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugGetConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .locations(params2)
        .jobs(params3)
        .debug.getConfig.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugGetConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['debug']['getConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['debug']['getConfig']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['debug']['getConfig']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['debug']['getConfig']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugGetConfigMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugSendCaptureMutationKey() {
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/debug/sendCapture',
    'POST',
  ] as const
}

export function getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugSendCaptureMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['debug']['sendCapture']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['debug']['sendCapture']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['debug']['sendCapture']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['debug']['sendCapture']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugSendCaptureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .locations(params2)
        .jobs(params3)
        .debug.sendCapture.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugSendCapture<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['debug']['sendCapture']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['debug']['sendCapture']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['debug']['sendCapture']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['debug']['sendCapture']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugSendCaptureMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetailsQueryKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
    >['executionDetails']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/executionDetails',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetailsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['executionDetails']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['executionDetails']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
    >['executionDetails']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['executionDetails']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetailsQueryKey>
  >({
    queryKey: getV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetailsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .locations(params2)
        .jobs(params3)
        .executionDetails.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['executionDetails']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['executionDetails']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['executionDetails']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetailsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
      >['executionDetails']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetailsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['executionDetails']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['executionDetails']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['executionDetails']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetailsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
      >['executionDetails']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetailsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessagesQueryKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
    >['messages']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/messages',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessagesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['messages']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['messages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
    >['messages']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['messages']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessagesQueryKey>
  >({
    queryKey: getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessagesQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .locations(params2)
        .jobs(params3)
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessages<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['messages']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['messages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['messages']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
      >['messages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessagesQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessages<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['messages']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['messages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['messages']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
      >['messages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessagesQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetricsQueryKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
    >['metrics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/metrics',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetricsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['metrics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['metrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
    >['metrics']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['metrics']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetricsQueryKey>
  >({
    queryKey: getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetricsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .locations(params2)
        .jobs(params3)
        .metrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetrics<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['metrics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['metrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['metrics']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
      >['metrics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetricsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetrics<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['metrics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['metrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['metrics']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
      >['metrics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetricsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotsQueryKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
) {
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/snapshots',
    params,
    params2,
    params3,
  ] as const
}

export function getV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['snapshots']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['snapshots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
    >['snapshots']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['snapshots']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotsQueryKey>
  >({
    queryKey: getV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotsQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .locations(params2)
        .jobs(params3)
        .snapshots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshots<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['snapshots']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['snapshots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['snapshots']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
      >['snapshots']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshots<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['snapshots']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['snapshots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['snapshots']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
      >['snapshots']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetailsQueryKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['stages']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['stages']
    >['executionDetails']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/stages/{stageId}/executionDetails',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetailsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['stages']
        >['executionDetails']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['stages']
        >['executionDetails']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['stages']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['stages']
    >['executionDetails']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['stages']
          >['executionDetails']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetailsQueryKey
    >
  >({
    queryKey:
      getV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetailsQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .locations(params2)
        .jobs(params3)
        .stages(params4)
        .executionDetails.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['stages']
        >['executionDetails']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['stages']
        >['executionDetails']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['stages']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
                >['stages']
              >['executionDetails']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetailsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['stages']
      >['executionDetails']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetailsQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['stages']
        >['executionDetails']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['stages']
        >['executionDetails']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>['stages']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
                >['stages']
              >['executionDetails']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetailsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['stages']
      >['executionDetails']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetailsQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsLeaseMutationKey() {
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/workItems:lease',
    'POST',
  ] as const
}

export function getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsLeaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['workItems:lease']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['workItems:lease']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['workItems:lease']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['workItems:lease']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsLeaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .locations(params2)
        .jobs(params3)
        ['workItems:lease'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsLease<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['workItems:lease']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['workItems:lease']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['workItems:lease']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['workItems:lease']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsLeaseMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsReportStatusMutationKey() {
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/workItems:reportStatus',
    'POST',
  ] as const
}

export function getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsReportStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['workItems:reportStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
          >['workItems:reportStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['workItems:reportStatus']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['workItems:reportStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsReportStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .locations(params2)
        .jobs(params3)
        ['workItems:reportStatus'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsReportStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
        >['workItems:reportStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
              >['workItems:reportStatus']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['workItems:reportStatus']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['jobs']
            >['workItems:reportStatus']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsReportStatusMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1b3ProjectsProjectIdLocationsLocationSnapshotsQueryKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/snapshots',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1b3ProjectsProjectIdLocationsLocationSnapshotsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationSnapshotsQueryKey>
  >({
    queryKey: getV1b3ProjectsProjectIdLocationsLocationSnapshotsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .locations(params2)
        .snapshots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1b3ProjectsProjectIdLocationsLocationSnapshots<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationSnapshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1b3ProjectsProjectIdLocationsLocationSnapshotsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1b3ProjectsProjectIdLocationsLocationSnapshots<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationSnapshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1b3ProjectsProjectIdLocationsLocationSnapshotsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdQueryKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
  >[0],
) {
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/snapshots/{snapshotId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdQueryKey>
  >({
    queryKey: getV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .locations(params2)
        .snapshots(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdMutationKey() {
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/snapshots/{snapshotId}',
    'DELETE',
  ] as const
}

export function getDeleteV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .locations(params2)
        .snapshots(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['snapshots']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1b3ProjectsProjectIdLocationsLocationTemplatesMutationKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/locations/{location}/templates', 'POST'] as const
}

export function getPostV1b3ProjectsProjectIdLocationsLocationTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1b3ProjectsProjectIdLocationsLocationTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .locations(params2)
        .templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1b3ProjectsProjectIdLocationsLocationTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1b3ProjectsProjectIdLocationsLocationTemplatesMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1b3ProjectsProjectIdLocationsLocationTemplatesGetQueryKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:get']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/templates:get',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1b3ProjectsProjectIdLocationsLocationTemplatesGetQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:get']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:get']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:get']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:get']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationTemplatesGetQueryKey>
  >({
    queryKey: getV1b3ProjectsProjectIdLocationsLocationTemplatesGetQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .locations(params2)
        ['templates:get'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1b3ProjectsProjectIdLocationsLocationTemplatesGet<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:get']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:get']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1b3.projects>['locations']
              >['templates:get']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationTemplatesGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:get']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1b3ProjectsProjectIdLocationsLocationTemplatesGetQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1b3ProjectsProjectIdLocationsLocationTemplatesGet<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:get']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:get']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1b3.projects>['locations']
              >['templates:get']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdLocationsLocationTemplatesGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:get']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1b3ProjectsProjectIdLocationsLocationTemplatesGetQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1b3ProjectsProjectIdLocationsLocationTemplatesLaunchMutationKey() {
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/locations/{location}/templates:launch',
    'POST',
  ] as const
}

export function getPostV1b3ProjectsProjectIdLocationsLocationTemplatesLaunchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:launch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1b3.projects>['locations']
          >['templates:launch']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:launch']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:launch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1b3ProjectsProjectIdLocationsLocationTemplatesLaunchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .locations(params2)
        ['templates:launch'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1b3ProjectsProjectIdLocationsLocationTemplatesLaunch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1b3.projects>['locations']>['templates:launch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['locations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1b3.projects>['locations']
              >['templates:launch']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['locations']
            >['templates:launch']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1b3.projects>['locations']
            >['templates:launch']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1b3ProjectsProjectIdLocationsLocationTemplatesLaunchMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1b3ProjectsProjectIdSnapshotsQueryKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1b3', '/v1b3/projects/{projectId}/snapshots', params, keyArgs] as const
}

export function getV1b3ProjectsProjectIdSnapshotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1b3ProjectsProjectIdSnapshotsQueryKey>
  >({
    queryKey: getV1b3ProjectsProjectIdSnapshotsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .snapshots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1b3ProjectsProjectIdSnapshots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdSnapshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1b3ProjectsProjectIdSnapshotsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1b3ProjectsProjectIdSnapshots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdSnapshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1b3ProjectsProjectIdSnapshotsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1b3ProjectsProjectIdSnapshotsMutationKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/snapshots', 'DELETE'] as const
}

export function getDeleteV1b3ProjectsProjectIdSnapshotsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1b3.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1b3ProjectsProjectIdSnapshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1b3.projects(params).snapshots.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1b3ProjectsProjectIdSnapshots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1b3ProjectsProjectIdSnapshotsMutationOptions<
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

export function getV1b3ProjectsProjectIdSnapshotsSnapshotIdQueryKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1b3',
    '/v1b3/projects/{projectId}/snapshots/{snapshotId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1b3ProjectsProjectIdSnapshotsSnapshotIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1b3ProjectsProjectIdSnapshotsSnapshotIdQueryKey>
  >({
    queryKey: getV1b3ProjectsProjectIdSnapshotsSnapshotIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        .snapshots(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1b3ProjectsProjectIdSnapshotsSnapshotId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdSnapshotsSnapshotIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1b3ProjectsProjectIdSnapshotsSnapshotIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1b3ProjectsProjectIdSnapshotsSnapshotId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1b3.projects>['snapshots']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdSnapshotsSnapshotIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1b3.projects>['snapshots']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1b3ProjectsProjectIdSnapshotsSnapshotIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1b3ProjectsProjectIdTemplatesMutationKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/templates', 'POST'] as const
}

export function getPostV1b3ProjectsProjectIdTemplatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1b3.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1b3.projects>['templates']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1b3.projects>['templates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1b3ProjectsProjectIdTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1b3.projects(params).templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1b3ProjectsProjectIdTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1b3.projects>['templates']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1b3.projects>['templates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1b3ProjectsProjectIdTemplatesMutationOptions<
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

export function getV1b3ProjectsProjectIdTemplatesGetQueryKey(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1b3.projects>['templates:get']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1b3', '/v1b3/projects/{projectId}/templates:get', params, keyArgs] as const
}

export function getV1b3ProjectsProjectIdTemplatesGetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates:get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates:get']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1b3.projects>['templates:get']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates:get']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1b3ProjectsProjectIdTemplatesGetQueryKey>
  >({
    queryKey: getV1b3ProjectsProjectIdTemplatesGetQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        ['templates:get'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1b3ProjectsProjectIdTemplatesGet<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates:get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates:get']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates:get']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdTemplatesGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1b3.projects>['templates:get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1b3ProjectsProjectIdTemplatesGetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1b3ProjectsProjectIdTemplatesGet<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates:get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates:get']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates:get']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1b3ProjectsProjectIdTemplatesGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1b3.projects>['templates:get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1b3ProjectsProjectIdTemplatesGetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1b3ProjectsProjectIdTemplatesLaunchMutationKey() {
  return ['v1b3', '/v1b3/projects/{projectId}/templates:launch', 'POST'] as const
}

export function getPostV1b3ProjectsProjectIdTemplatesLaunchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1b3.projects>['templates:launch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1b3.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates:launch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1b3.projects>['templates:launch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1b3.projects>['templates:launch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1b3ProjectsProjectIdTemplatesLaunchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1b3
        .projects(params)
        ['templates:launch'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1b3ProjectsProjectIdTemplatesLaunch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1b3.projects>['templates:launch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1b3.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1b3.projects>['templates:launch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1b3.projects>['templates:launch']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1b3.projects>['templates:launch']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1b3ProjectsProjectIdTemplatesLaunchMutationOptions<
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
