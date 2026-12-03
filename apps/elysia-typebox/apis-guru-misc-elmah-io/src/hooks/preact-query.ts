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

export function getV3Key() {
  return ['v3'] as const
}

export function getV3DeploymentsQueryKey() {
  return ['v3', '/v3/deployments'] as const
}

export function getV3DeploymentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.deployments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.deployments.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.deployments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.deployments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3DeploymentsQueryKey>
  >({
    queryKey: getV3DeploymentsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.deployments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3Deployments<
  TData = Extract<Awaited<ReturnType<typeof client.v3.deployments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.deployments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.deployments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3DeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.deployments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3DeploymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3Deployments<
  TData = Extract<Awaited<ReturnType<typeof client.v3.deployments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.deployments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.deployments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3DeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.deployments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3DeploymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3DeploymentsMutationKey() {
  return ['v3', '/v3/deployments', 'POST'] as const
}

export function getPostV3DeploymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.deployments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.deployments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.deployments.post>[0]
      options?: Parameters<typeof client.v3.deployments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3DeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3Deployments<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.deployments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v3.deployments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v3.deployments.post>[0]
          options?: Parameters<typeof client.v3.deployments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3DeploymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3DeploymentsIdQueryKey(params: Parameters<typeof client.v3.deployments>[0]) {
  return ['v3', '/v3/deployments/{id}', params] as const
}

export function getV3DeploymentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v3.deployments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3DeploymentsIdQueryKey>
  >({
    queryKey: getV3DeploymentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .deployments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3DeploymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.deployments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3DeploymentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.deployments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3DeploymentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3DeploymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.deployments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3DeploymentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.deployments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3DeploymentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV3DeploymentsIdMutationKey() {
  return ['v3', '/v3/deployments/{id}', 'DELETE'] as const
}

export function getDeleteV3DeploymentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.deployments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.deployments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3.deployments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3DeploymentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.deployments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3DeploymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.deployments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.deployments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v3.deployments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v3.deployments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV3DeploymentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV3HeartbeatsLogIdIdMutationKey() {
  return ['v3', '/v3/heartbeats/{logId}/{id}', 'POST'] as const
}

export function getPostV3HeartbeatsLogIdIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.heartbeats>[0],
  params2: Parameters<ReturnType<typeof client.v3.heartbeats>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3HeartbeatsLogIdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.heartbeats(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3HeartbeatsLogIdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.heartbeats>[0],
  params2: Parameters<ReturnType<typeof client.v3.heartbeats>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v3.heartbeats>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3HeartbeatsLogIdIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getV3LogsQueryKey() {
  return ['v3', '/v3/logs'] as const
}

export function getV3LogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.logs.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3LogsQueryKey>
  >({
    queryKey: getV3LogsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3Logs<
  TData = Extract<Awaited<ReturnType<typeof client.v3.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3LogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3LogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3Logs<
  TData = Extract<Awaited<ReturnType<typeof client.v3.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3LogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3LogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3LogsMutationKey() {
  return ['v3', '/v3/logs', 'POST'] as const
}

export function getPostV3LogsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.logs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.logs.post>[0]
      options?: Parameters<typeof client.v3.logs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3LogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.logs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3Logs<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v3.logs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v3.logs.post>[0]
          options?: Parameters<typeof client.v3.logs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3LogsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3LogsIdQueryKey(params: Parameters<typeof client.v3.logs>[0]) {
  return ['v3', '/v3/logs/{id}', params] as const
}

export function getV3LogsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: Parameters<ReturnType<typeof client.v3.logs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3LogsIdQueryKey>
  >({
    queryKey: getV3LogsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .logs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3LogsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3LogsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3LogsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3LogsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3LogsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3LogsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3LogsIdDiagnoseQueryKey(params: Parameters<typeof client.v3.logs>[0]) {
  return ['v3', '/v3/logs/{id}/_diagnose', params] as const
}

export function getV3LogsIdDiagnoseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_diagnose']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_diagnose']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: Parameters<ReturnType<typeof client.v3.logs>['_diagnose']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_diagnose']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3LogsIdDiagnoseQueryKey>
  >({
    queryKey: getV3LogsIdDiagnoseQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .logs(params)
        ._diagnose.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3LogsIdDiagnose<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_diagnose']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_diagnose']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_diagnose']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3LogsIdDiagnoseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.logs>['_diagnose']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3LogsIdDiagnoseQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3LogsIdDiagnose<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_diagnose']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_diagnose']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_diagnose']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3LogsIdDiagnoseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.logs>['_diagnose']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3LogsIdDiagnoseQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3LogsIdDisableMutationKey() {
  return ['v3', '/v3/logs/{id}/_disable', 'POST'] as const
}

export function getPostV3LogsIdDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.logs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_disable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.logs>['_disable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.logs>['_disable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3LogsIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.logs(params)._disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3LogsIdDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_disable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v3.logs>['_disable']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v3.logs>['_disable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3LogsIdDisableMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV3LogsIdEnableMutationKey() {
  return ['v3', '/v3/logs/{id}/_enable', 'POST'] as const
}

export function getPostV3LogsIdEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.logs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.logs>['_enable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.logs>['_enable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3LogsIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.logs(params)._enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3LogsIdEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.logs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.logs>['_enable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v3.logs>['_enable']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v3.logs>['_enable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3LogsIdEnableMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3MessagesLogIdQueryKey(
  params: Parameters<typeof client.v3.messages>[0],
  options?: Parameters<ReturnType<typeof client.v3.messages>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/messages/{logId}', params, keyArgs] as const
}

export function getV3MessagesLogIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.messages>[0],
  options?: Parameters<ReturnType<typeof client.v3.messages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.messages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3MessagesLogIdQueryKey>
  >({
    queryKey: getV3MessagesLogIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .messages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3MessagesLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.messages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.messages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3MessagesLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3MessagesLogIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3MessagesLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.messages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.messages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3MessagesLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3MessagesLogIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3MessagesLogIdMutationKey() {
  return ['v3', '/v3/messages/{logId}', 'POST'] as const
}

export function getPostV3MessagesLogIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.messages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.messages>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.messages>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.messages>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3MessagesLogIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.messages(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3MessagesLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.messages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.messages>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3.messages>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v3.messages>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3MessagesLogIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV3MessagesLogIdMutationKey() {
  return ['v3', '/v3/messages/{logId}', 'DELETE'] as const
}

export function getDeleteV3MessagesLogIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.messages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.messages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.messages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3.messages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3MessagesLogIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.messages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3MessagesLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.messages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.messages>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3.messages>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v3.messages>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV3MessagesLogIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV3MessagesLogIdBulkMutationKey() {
  return ['v3', '/v3/messages/{logId}/_bulk', 'POST'] as const
}

export function getPostV3MessagesLogIdBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['_bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.messages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.messages>['_bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.messages>['_bulk']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.messages>['_bulk']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3MessagesLogIdBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.messages(params)._bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3MessagesLogIdBulk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['_bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.messages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.messages>['_bulk']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3.messages>['_bulk']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v3.messages>['_bulk']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3MessagesLogIdBulkMutationOptions<TError, TOnMutateResult>(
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

export function getPostV3MessagesLogIdFixMutationKey() {
  return ['v3', '/v3/messages/{logId}/_fix', 'POST'] as const
}

export function getPostV3MessagesLogIdFixMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['_fix']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.messages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.messages>['_fix']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.messages>['_fix']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.messages>['_fix']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3MessagesLogIdFixMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.messages(params)._fix.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3MessagesLogIdFix<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.messages>['_fix']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.messages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.messages>['_fix']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3.messages>['_fix']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v3.messages>['_fix']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3MessagesLogIdFixMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3MessagesLogIdIdQueryKey(
  params: Parameters<typeof client.v3.messages>[0],
  params2: Parameters<ReturnType<typeof client.v3.messages>>[0],
) {
  return ['v3', '/v3/messages/{logId}/{id}', params, params2] as const
}

export function getV3MessagesLogIdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.messages>[0],
  params2: Parameters<ReturnType<typeof client.v3.messages>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3MessagesLogIdIdQueryKey>
  >({
    queryKey: getV3MessagesLogIdIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .messages(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3MessagesLogIdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.messages>[0],
  params2: Parameters<ReturnType<typeof client.v3.messages>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3MessagesLogIdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3MessagesLogIdIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3MessagesLogIdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.messages>[0],
  params2: Parameters<ReturnType<typeof client.v3.messages>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3MessagesLogIdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3MessagesLogIdIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV3MessagesLogIdIdMutationKey() {
  return ['v3', '/v3/messages/{logId}/{id}', 'DELETE'] as const
}

export function getDeleteV3MessagesLogIdIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.messages>[0],
  params2: Parameters<ReturnType<typeof client.v3.messages>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3MessagesLogIdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.messages(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3MessagesLogIdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.messages>[0],
  params2: Parameters<ReturnType<typeof client.v3.messages>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV3MessagesLogIdIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostV3MessagesLogIdIdFixMutationKey() {
  return ['v3', '/v3/messages/{logId}/{id}/_fix', 'POST'] as const
}

export function getPostV3MessagesLogIdIdFixMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.messages>[0],
  params2: Parameters<ReturnType<typeof client.v3.messages>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3MessagesLogIdIdFixMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.messages(params)(params2)._fix.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3MessagesLogIdIdFix<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.messages>[0],
  params2: Parameters<ReturnType<typeof client.v3.messages>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_fix']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3MessagesLogIdIdFixMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostV3MessagesLogIdIdHideMutationKey() {
  return ['v3', '/v3/messages/{logId}/{id}/_hide', 'POST'] as const
}

export function getPostV3MessagesLogIdIdHideMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.messages>[0],
  params2: Parameters<ReturnType<typeof client.v3.messages>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3MessagesLogIdIdHideMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.messages(params)(params2)._hide.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3MessagesLogIdIdHide<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.messages>[0],
  params2: Parameters<ReturnType<typeof client.v3.messages>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v3.messages>>['_hide']['post']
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
  const mutationDefaults = getPostV3MessagesLogIdIdHideMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostV3SourcemapsLogIdMutationKey() {
  return ['v3', '/v3/sourcemaps/{logId}', 'POST'] as const
}

export function getPostV3SourcemapsLogIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.sourcemaps>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.sourcemaps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.sourcemaps>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.sourcemaps>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.sourcemaps>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3SourcemapsLogIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.sourcemaps(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3SourcemapsLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.sourcemaps>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.sourcemaps>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.sourcemaps>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3.sourcemaps>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v3.sourcemaps>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3SourcemapsLogIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3UptimechecksQueryKey() {
  return ['v3', '/v3/uptimechecks'] as const
}

export function getV3UptimechecksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.uptimechecks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.uptimechecks.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.uptimechecks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.uptimechecks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3UptimechecksQueryKey>
  >({
    queryKey: getV3UptimechecksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.uptimechecks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3Uptimechecks<
  TData = Extract<Awaited<ReturnType<typeof client.v3.uptimechecks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.uptimechecks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.uptimechecks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3UptimechecksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.uptimechecks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3UptimechecksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3Uptimechecks<
  TData = Extract<Awaited<ReturnType<typeof client.v3.uptimechecks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.uptimechecks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.uptimechecks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3UptimechecksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.uptimechecks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3UptimechecksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
