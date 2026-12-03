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

export function getInternalKey() {
  return ['internal'] as const
}

export function getProfilingGroupsKey() {
  return ['profilingGroups'] as const
}

export function getProfilingGroupsClientTokenKey() {
  return ['profilingGroups#clientToken'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getProfilingGroupsProfilingGroupNameNotificationConfigurationQueryKey(
  params: Parameters<typeof client.profilingGroups>[0],
) {
  return [
    'profilingGroups',
    '/profilingGroups/{profilingGroupName}/notificationConfiguration',
    params,
  ] as const
}

export function getProfilingGroupsProfilingGroupNameNotificationConfigurationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: Parameters<
    ReturnType<typeof client.profilingGroups>['notificationConfiguration']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProfilingGroupsProfilingGroupNameNotificationConfigurationQueryKey>
  >({
    queryKey: getProfilingGroupsProfilingGroupNameNotificationConfigurationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .profilingGroups(params)
        .notificationConfiguration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProfilingGroupsProfilingGroupNameNotificationConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.profilingGroups>['notificationConfiguration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProfilingGroupsProfilingGroupNameNotificationConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.profilingGroups>['notificationConfiguration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProfilingGroupsProfilingGroupNameNotificationConfigurationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProfilingGroupsProfilingGroupNameNotificationConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.profilingGroups>['notificationConfiguration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProfilingGroupsProfilingGroupNameNotificationConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.profilingGroups>['notificationConfiguration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProfilingGroupsProfilingGroupNameNotificationConfigurationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProfilingGroupsProfilingGroupNameNotificationConfigurationMutationKey() {
  return [
    'profilingGroups',
    '/profilingGroups/{profilingGroupName}/notificationConfiguration',
    'POST',
  ] as const
}

export function getPostProfilingGroupsProfilingGroupNameNotificationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.profilingGroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.profilingGroups>['notificationConfiguration']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.profilingGroups>['notificationConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProfilingGroupsProfilingGroupNameNotificationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .profilingGroups(params)
        .notificationConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProfilingGroupsProfilingGroupNameNotificationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.profilingGroups>['notificationConfiguration']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.profilingGroups>['notificationConfiguration']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.profilingGroups>['notificationConfiguration']['post']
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
    getPostProfilingGroupsProfilingGroupNameNotificationConfigurationMutationOptions<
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

export function getPostProfilingGroupsProfilingGroupNameFramesMetricsMutationKey() {
  return [
    'profilingGroups',
    '/profilingGroups/{profilingGroupName}/frames/-/metrics',
    'POST',
  ] as const
}

export function getPostProfilingGroupsProfilingGroupNameFramesMetricsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.profilingGroups>['frames']['-']['metrics']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.profilingGroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.profilingGroups>['frames']['-']['metrics']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.profilingGroups>['frames']['-']['metrics']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.profilingGroups>['frames']['-']['metrics']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProfilingGroupsProfilingGroupNameFramesMetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .profilingGroups(params)
        .frames['-'].metrics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProfilingGroupsProfilingGroupNameFramesMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.profilingGroups>['frames']['-']['metrics']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.profilingGroups>['frames']['-']['metrics']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.profilingGroups>['frames']['-']['metrics']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.profilingGroups>['frames']['-']['metrics']['post']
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
  const mutationDefaults = getPostProfilingGroupsProfilingGroupNameFramesMetricsMutationOptions<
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

export function getPostProfilingGroupsProfilingGroupNameConfigureAgentMutationKey() {
  return [
    'profilingGroups',
    '/profilingGroups/{profilingGroupName}/configureAgent',
    'POST',
  ] as const
}

export function getPostProfilingGroupsProfilingGroupNameConfigureAgentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.profilingGroups>['configureAgent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.profilingGroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['configureAgent']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.profilingGroups>['configureAgent']['post']>[0]
      options?: Parameters<ReturnType<typeof client.profilingGroups>['configureAgent']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProfilingGroupsProfilingGroupNameConfigureAgentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .profilingGroups(params)
        .configureAgent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProfilingGroupsProfilingGroupNameConfigureAgent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.profilingGroups>['configureAgent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['configureAgent']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.profilingGroups>['configureAgent']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.profilingGroups>['configureAgent']['post']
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
  const mutationDefaults = getPostProfilingGroupsProfilingGroupNameConfigureAgentMutationOptions<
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

export function getPostProfilingGroupsClientTokenMutationKey() {
  return ['profilingGroups#clientToken', '/profilingGroups#clientToken', 'POST'] as const
}

export function getPostProfilingGroupsClientTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['profilingGroups#clientToken']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['profilingGroups#clientToken']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['profilingGroups#clientToken']['post']>[0]
      options: Parameters<(typeof client)['profilingGroups#clientToken']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProfilingGroupsClientTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['profilingGroups#clientToken'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProfilingGroupsClientToken<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['profilingGroups#clientToken']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['profilingGroups#clientToken']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['profilingGroups#clientToken']['post']>[0]
          options: Parameters<(typeof client)['profilingGroups#clientToken']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProfilingGroupsClientTokenMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProfilingGroupsProfilingGroupNameQueryKey(
  params: Parameters<typeof client.profilingGroups>[0],
) {
  return ['profilingGroups', '/profilingGroups/{profilingGroupName}', params] as const
}

export function getProfilingGroupsProfilingGroupNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: Parameters<ReturnType<typeof client.profilingGroups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProfilingGroupsProfilingGroupNameQueryKey>
  >({
    queryKey: getProfilingGroupsProfilingGroupNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .profilingGroups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProfilingGroupsProfilingGroupName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProfilingGroupsProfilingGroupNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.profilingGroups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProfilingGroupsProfilingGroupNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProfilingGroupsProfilingGroupName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProfilingGroupsProfilingGroupNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.profilingGroups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProfilingGroupsProfilingGroupNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutProfilingGroupsProfilingGroupNameMutationKey() {
  return ['profilingGroups', '/profilingGroups/{profilingGroupName}', 'PUT'] as const
}

export function getPutProfilingGroupsProfilingGroupNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.profilingGroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.profilingGroups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.profilingGroups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProfilingGroupsProfilingGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.profilingGroups(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProfilingGroupsProfilingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.profilingGroups>['put']>[0]
          options?: Parameters<ReturnType<typeof client.profilingGroups>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProfilingGroupsProfilingGroupNameMutationOptions<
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

export function getDeleteProfilingGroupsProfilingGroupNameMutationKey() {
  return ['profilingGroups', '/profilingGroups/{profilingGroupName}', 'DELETE'] as const
}

export function getDeleteProfilingGroupsProfilingGroupNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.profilingGroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.profilingGroups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.profilingGroups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProfilingGroupsProfilingGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.profilingGroups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProfilingGroupsProfilingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.profilingGroups>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.profilingGroups>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProfilingGroupsProfilingGroupNameMutationOptions<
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

export function getInternalFindingsReportsQueryKey(
  options?: Parameters<typeof client.internal.findingsReports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['internal', '/internal/findingsReports', keyArgs] as const
}

export function getInternalFindingsReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal.findingsReports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal.findingsReports.get>>['error'], null>,
>(options?: Parameters<typeof client.internal.findingsReports.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.internal.findingsReports.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInternalFindingsReportsQueryKey>
  >({
    queryKey: getInternalFindingsReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.internal.findingsReports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInternalFindingsReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal.findingsReports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal.findingsReports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.internal.findingsReports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternalFindingsReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal.findingsReports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInternalFindingsReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInternalFindingsReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal.findingsReports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal.findingsReports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.internal.findingsReports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternalFindingsReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal.findingsReports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInternalFindingsReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProfilingGroupsProfilingGroupNamePolicyQueryKey(
  params: Parameters<typeof client.profilingGroups>[0],
) {
  return ['profilingGroups', '/profilingGroups/{profilingGroupName}/policy', params] as const
}

export function getProfilingGroupsProfilingGroupNamePolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['policy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: Parameters<ReturnType<typeof client.profilingGroups>['policy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['policy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProfilingGroupsProfilingGroupNamePolicyQueryKey>
  >({
    queryKey: getProfilingGroupsProfilingGroupNamePolicyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .profilingGroups(params)
        .policy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProfilingGroupsProfilingGroupNamePolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['policy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['policy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProfilingGroupsProfilingGroupNamePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.profilingGroups>['policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProfilingGroupsProfilingGroupNamePolicyQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProfilingGroupsProfilingGroupNamePolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['policy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['policy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProfilingGroupsProfilingGroupNamePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.profilingGroups>['policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProfilingGroupsProfilingGroupNamePolicyQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProfilingGroupsProfilingGroupNameProfileQueryKey(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: Parameters<ReturnType<typeof client.profilingGroups>['profile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'profilingGroups',
    '/profilingGroups/{profilingGroupName}/profile',
    params,
    keyArgs,
  ] as const
}

export function getProfilingGroupsProfilingGroupNameProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['profile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['profile']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: Parameters<ReturnType<typeof client.profilingGroups>['profile']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['profile']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProfilingGroupsProfilingGroupNameProfileQueryKey>
  >({
    queryKey: getProfilingGroupsProfilingGroupNameProfileQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .profilingGroups(params)
        .profile.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProfilingGroupsProfilingGroupNameProfile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['profile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['profile']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['profile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProfilingGroupsProfilingGroupNameProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.profilingGroups>['profile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProfilingGroupsProfilingGroupNameProfileQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProfilingGroupsProfilingGroupNameProfile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['profile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['profile']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['profile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProfilingGroupsProfilingGroupNameProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.profilingGroups>['profile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProfilingGroupsProfilingGroupNameProfileQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTimeQueryKey(
  params: Parameters<typeof client.internal.profilingGroups>[0],
  options: Parameters<
    ReturnType<typeof client.internal.profilingGroups>['recommendations#endTime&startTime']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'internal',
    '/internal/profilingGroups/{profilingGroupName}/recommendations#endTime&startTime',
    params,
    keyArgs,
  ] as const
}

export function getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTimeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.internal.profilingGroups
        >['recommendations#endTime&startTime']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.internal.profilingGroups
        >['recommendations#endTime&startTime']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.internal.profilingGroups>[0],
  options: Parameters<
    ReturnType<typeof client.internal.profilingGroups>['recommendations#endTime&startTime']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.internal.profilingGroups
          >['recommendations#endTime&startTime']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTimeQueryKey
    >
  >({
    queryKey: getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTimeQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.internal
        .profilingGroups(params)
        ['recommendations#endTime&startTime'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTime<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.internal.profilingGroups
        >['recommendations#endTime&startTime']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.internal.profilingGroups
        >['recommendations#endTime&startTime']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.internal.profilingGroups>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.internal.profilingGroups
              >['recommendations#endTime&startTime']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTimeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.internal.profilingGroups>['recommendations#endTime&startTime']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTimeQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTime<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.internal.profilingGroups
        >['recommendations#endTime&startTime']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.internal.profilingGroups
        >['recommendations#endTime&startTime']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.internal.profilingGroups>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.internal.profilingGroups
              >['recommendations#endTime&startTime']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTimeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.internal.profilingGroups>['recommendations#endTime&startTime']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTimeQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTimeQueryKey(
  params: Parameters<typeof client.internal.profilingGroups>[0],
  options: Parameters<
    ReturnType<typeof client.internal.profilingGroups>['findingsReports#endTime&startTime']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'internal',
    '/internal/profilingGroups/{profilingGroupName}/findingsReports#endTime&startTime',
    params,
    keyArgs,
  ] as const
}

export function getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTimeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.internal.profilingGroups
        >['findingsReports#endTime&startTime']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.internal.profilingGroups
        >['findingsReports#endTime&startTime']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.internal.profilingGroups>[0],
  options: Parameters<
    ReturnType<typeof client.internal.profilingGroups>['findingsReports#endTime&startTime']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.internal.profilingGroups
          >['findingsReports#endTime&startTime']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTimeQueryKey
    >
  >({
    queryKey: getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTimeQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.internal
        .profilingGroups(params)
        ['findingsReports#endTime&startTime'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTime<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.internal.profilingGroups
        >['findingsReports#endTime&startTime']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.internal.profilingGroups
        >['findingsReports#endTime&startTime']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.internal.profilingGroups>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.internal.profilingGroups
              >['findingsReports#endTime&startTime']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTimeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.internal.profilingGroups>['findingsReports#endTime&startTime']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTimeQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTime<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.internal.profilingGroups
        >['findingsReports#endTime&startTime']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.internal.profilingGroups
        >['findingsReports#endTime&startTime']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.internal.profilingGroups>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.internal.profilingGroups
              >['findingsReports#endTime&startTime']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTimeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.internal.profilingGroups>['findingsReports#endTime&startTime']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTimeQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTimeQueryKey(
  params: Parameters<typeof client.profilingGroups>[0],
  options: Parameters<
    ReturnType<typeof client.profilingGroups>['profileTimes#endTime&period&startTime']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'profilingGroups',
    '/profilingGroups/{profilingGroupName}/profileTimes#endTime&period&startTime',
    params,
    keyArgs,
  ] as const
}

export function getProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTimeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.profilingGroups>['profileTimes#endTime&period&startTime']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.profilingGroups>['profileTimes#endTime&period&startTime']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options: Parameters<
    ReturnType<typeof client.profilingGroups>['profileTimes#endTime&period&startTime']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.profilingGroups>['profileTimes#endTime&period&startTime']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTimeQueryKey
    >
  >({
    queryKey: getProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTimeQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .profilingGroups(params)
        ['profileTimes#endTime&period&startTime'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTime<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.profilingGroups>['profileTimes#endTime&period&startTime']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.profilingGroups>['profileTimes#endTime&period&startTime']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.profilingGroups
              >['profileTimes#endTime&period&startTime']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTimeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.profilingGroups>['profileTimes#endTime&period&startTime']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTimeQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTime<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.profilingGroups>['profileTimes#endTime&period&startTime']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.profilingGroups>['profileTimes#endTime&period&startTime']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.profilingGroups
              >['profileTimes#endTime&period&startTime']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTimeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.profilingGroups>['profileTimes#endTime&period&startTime']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTimeQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProfilingGroupsQueryKey(
  options?: Parameters<typeof client.profilingGroups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['profilingGroups', '/profilingGroups', keyArgs] as const
}

export function getProfilingGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.profilingGroups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profilingGroups.get>>['error'], null>,
>(options?: Parameters<typeof client.profilingGroups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.profilingGroups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProfilingGroupsQueryKey>
  >({
    queryKey: getProfilingGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.profilingGroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProfilingGroups<
  TData = Extract<Awaited<ReturnType<typeof client.profilingGroups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profilingGroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.profilingGroups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProfilingGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.profilingGroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProfilingGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProfilingGroups<
  TData = Extract<Awaited<ReturnType<typeof client.profilingGroups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profilingGroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.profilingGroups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProfilingGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.profilingGroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProfilingGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getPostProfilingGroupsProfilingGroupNameAgentProfileContentTypeMutationKey() {
  return [
    'profilingGroups',
    '/profilingGroups/{profilingGroupName}/agentProfile#Content-Type',
    'POST',
  ] as const
}

export function getPostProfilingGroupsProfilingGroupNameAgentProfileContentTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.profilingGroups>['agentProfile#Content-Type']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.profilingGroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.profilingGroups>['agentProfile#Content-Type']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.profilingGroups>['agentProfile#Content-Type']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.profilingGroups>['agentProfile#Content-Type']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProfilingGroupsProfilingGroupNameAgentProfileContentTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .profilingGroups(params)
        ['agentProfile#Content-Type'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProfilingGroupsProfilingGroupNameAgentProfileContentType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.profilingGroups>['agentProfile#Content-Type']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.profilingGroups>['agentProfile#Content-Type']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.profilingGroups>['agentProfile#Content-Type']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.profilingGroups>['agentProfile#Content-Type']['post']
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
    getPostProfilingGroupsProfilingGroupNameAgentProfileContentTypeMutationOptions<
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

export function getPutProfilingGroupsProfilingGroupNamePolicyActionGroupMutationKey() {
  return [
    'profilingGroups',
    '/profilingGroups/{profilingGroupName}/policy/{actionGroup}',
    'PUT',
  ] as const
}

export function getPutProfilingGroupsProfilingGroupNamePolicyActionGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.profilingGroups>['policy']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  params2: Parameters<ReturnType<typeof client.profilingGroups>['policy']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.profilingGroups>['policy']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.profilingGroups>['policy']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.profilingGroups>['policy']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProfilingGroupsProfilingGroupNamePolicyActionGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .profilingGroups(params)
        .policy(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProfilingGroupsProfilingGroupNamePolicyActionGroup<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.profilingGroups>['policy']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  params2: Parameters<ReturnType<typeof client.profilingGroups>['policy']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.profilingGroups>['policy']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.profilingGroups>['policy']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.profilingGroups>['policy']>['put']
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
  const mutationDefaults = getPutProfilingGroupsProfilingGroupNamePolicyActionGroupMutationOptions<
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

export function getDeleteProfilingGroupsProfilingGroupNameNotificationConfigurationChannelIdMutationKey() {
  return [
    'profilingGroups',
    '/profilingGroups/{profilingGroupName}/notificationConfiguration/{channelId}',
    'DELETE',
  ] as const
}

export function getDeleteProfilingGroupsProfilingGroupNameNotificationConfigurationChannelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  params2: Parameters<ReturnType<typeof client.profilingGroups>['notificationConfiguration']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.profilingGroups>['notificationConfiguration']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteProfilingGroupsProfilingGroupNameNotificationConfigurationChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .profilingGroups(params)
        .notificationConfiguration(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProfilingGroupsProfilingGroupNameNotificationConfigurationChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  params2: Parameters<ReturnType<typeof client.profilingGroups>['notificationConfiguration']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.profilingGroups>['notificationConfiguration']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.profilingGroups>['notificationConfiguration']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.profilingGroups>['notificationConfiguration']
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
    getDeleteProfilingGroupsProfilingGroupNameNotificationConfigurationChannelIdMutationOptions<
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

export function getPostInternalProfilingGroupsProfilingGroupNameAnomaliesAnomalyInstanceIdFeedbackMutationKey() {
  return [
    'internal',
    '/internal/profilingGroups/{profilingGroupName}/anomalies/{anomalyInstanceId}/feedback',
    'POST',
  ] as const
}

export function getPostInternalProfilingGroupsProfilingGroupNameAnomaliesAnomalyInstanceIdFeedbackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.internal.profilingGroups>['anomalies']
        >['feedback']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.internal.profilingGroups>[0],
  params2: Parameters<ReturnType<typeof client.internal.profilingGroups>['anomalies']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.internal.profilingGroups>['anomalies']
          >['feedback']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.internal.profilingGroups>['anomalies']
        >['feedback']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.internal.profilingGroups>['anomalies']
        >['feedback']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostInternalProfilingGroupsProfilingGroupNameAnomaliesAnomalyInstanceIdFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.internal
        .profilingGroups(params)
        .anomalies(params2)
        .feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInternalProfilingGroupsProfilingGroupNameAnomaliesAnomalyInstanceIdFeedback<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.internal.profilingGroups>['anomalies']
        >['feedback']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.internal.profilingGroups>[0],
  params2: Parameters<ReturnType<typeof client.internal.profilingGroups>['anomalies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.internal.profilingGroups>['anomalies']
              >['feedback']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.internal.profilingGroups>['anomalies']
            >['feedback']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.internal.profilingGroups>['anomalies']
            >['feedback']['post']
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
    getPostInternalProfilingGroupsProfilingGroupNameAnomaliesAnomalyInstanceIdFeedbackMutationOptions<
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
