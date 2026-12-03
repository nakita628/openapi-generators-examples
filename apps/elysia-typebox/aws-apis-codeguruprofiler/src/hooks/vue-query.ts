import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
) {
  return [
    'profilingGroups',
    '/profilingGroups/{profilingGroupName}/notificationConfiguration',
    toValue(params),
  ] as const
}

export function getProfilingGroupsProfilingGroupNameNotificationConfigurationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
  options?: Parameters<
    ReturnType<typeof client.profilingGroups>['notificationConfiguration']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProfilingGroupsProfilingGroupNameNotificationConfigurationQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .profilingGroups(toValue(params))
        .notificationConfiguration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.profilingGroups>['notificationConfiguration']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProfilingGroupsProfilingGroupNameNotificationConfigurationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getProfilingGroupsProfilingGroupNameNotificationConfigurationQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .profilingGroups(toValue(params))
          .notificationConfiguration.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>) {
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
        .profilingGroups(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>) {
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
        .profilingGroups(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.profilingGroups>['frames']['-']['metrics']['post']
              >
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>) {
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
        .profilingGroups(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.profilingGroups>['configureAgent']['post']>
            >,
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
) {
  return ['profilingGroups', '/profilingGroups/{profilingGroupName}', toValue(params)] as const
}

export function getProfilingGroupsProfilingGroupNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
  options?: Parameters<ReturnType<typeof client.profilingGroups>['get']>[0],
) {
  return {
    queryKey: computed(() => getProfilingGroupsProfilingGroupNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .profilingGroups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProfilingGroupsProfilingGroupNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProfilingGroupsProfilingGroupNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .profilingGroups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>) {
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
      const { data, error } = await client.profilingGroups(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>) {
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
      const { data, error } = await client.profilingGroups(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getInternalFindingsReportsQueryOptions(
  options?: Parameters<typeof client.internal.findingsReports.get>[0],
) {
  return {
    queryKey: getInternalFindingsReportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.internal.findingsReports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.internal.findingsReports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.internal.findingsReports.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInternalFindingsReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal.findingsReports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInternalFindingsReportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.internal.findingsReports.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProfilingGroupsProfilingGroupNamePolicyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
) {
  return [
    'profilingGroups',
    '/profilingGroups/{profilingGroupName}/policy',
    toValue(params),
  ] as const
}

export function getProfilingGroupsProfilingGroupNamePolicyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
  options?: Parameters<ReturnType<typeof client.profilingGroups>['policy']['get']>[0],
) {
  return {
    queryKey: computed(() => getProfilingGroupsProfilingGroupNamePolicyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .profilingGroups(toValue(params))
        .policy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['policy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['policy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProfilingGroupsProfilingGroupNamePolicyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProfilingGroupsProfilingGroupNamePolicyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .profilingGroups(toValue(params))
          .policy.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProfilingGroupsProfilingGroupNameProfileQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
  options?: Parameters<ReturnType<typeof client.profilingGroups>['profile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'profilingGroups',
    '/profilingGroups/{profilingGroupName}/profile',
    toValue(params),
    keyArgs,
  ] as const
}

export function getProfilingGroupsProfilingGroupNameProfileQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
  options?: Parameters<ReturnType<typeof client.profilingGroups>['profile']['get']>[0],
) {
  return {
    queryKey: computed(() => getProfilingGroupsProfilingGroupNameProfileQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .profilingGroups(toValue(params))
        .profile.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['profile']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['profile']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProfilingGroupsProfilingGroupNameProfileQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getProfilingGroupsProfilingGroupNameProfileQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .profilingGroups(toValue(params))
          .profile.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTimeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.internal.profilingGroups>[0]>,
  options: Parameters<
    ReturnType<typeof client.internal.profilingGroups>['recommendations#endTime&startTime']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'internal',
    '/internal/profilingGroups/{profilingGroupName}/recommendations#endTime&startTime',
    toValue(params),
    keyArgs,
  ] as const
}

export function getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTimeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.internal.profilingGroups>[0]>,
  options: Parameters<
    ReturnType<typeof client.internal.profilingGroups>['recommendations#endTime&startTime']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTimeQueryKey(
        params,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.internal
        .profilingGroups(toValue(params))
        ['recommendations#endTime&startTime'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.internal.profilingGroups>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTimeQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTimeQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.internal
          .profilingGroups(toValue(params))
          ['recommendations#endTime&startTime'].get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTimeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.internal.profilingGroups>[0]>,
  options: Parameters<
    ReturnType<typeof client.internal.profilingGroups>['findingsReports#endTime&startTime']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'internal',
    '/internal/profilingGroups/{profilingGroupName}/findingsReports#endTime&startTime',
    toValue(params),
    keyArgs,
  ] as const
}

export function getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTimeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.internal.profilingGroups>[0]>,
  options: Parameters<
    ReturnType<typeof client.internal.profilingGroups>['findingsReports#endTime&startTime']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTimeQueryKey(
        params,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.internal
        .profilingGroups(toValue(params))
        ['findingsReports#endTime&startTime'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.internal.profilingGroups>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTimeQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTimeQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.internal
          .profilingGroups(toValue(params))
          ['findingsReports#endTime&startTime'].get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTimeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
  options: Parameters<
    ReturnType<typeof client.profilingGroups>['profileTimes#endTime&period&startTime']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'profilingGroups',
    '/profilingGroups/{profilingGroupName}/profileTimes#endTime&period&startTime',
    toValue(params),
    keyArgs,
  ] as const
}

export function getProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTimeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
  options: Parameters<
    ReturnType<typeof client.profilingGroups>['profileTimes#endTime&period&startTime']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTimeQueryKey(
        params,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .profilingGroups(toValue(params))
        ['profileTimes#endTime&period&startTime'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTimeQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTimeQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .profilingGroups(toValue(params))
          ['profileTimes#endTime&period&startTime'].get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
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

export function getProfilingGroupsQueryOptions(
  options?: Parameters<typeof client.profilingGroups.get>[0],
) {
  return {
    queryKey: getProfilingGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.profilingGroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProfilingGroups<
  TData = Extract<Awaited<ReturnType<typeof client.profilingGroups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profilingGroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.profilingGroups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.profilingGroups.get>>, { error: null }>['data'],
          ReturnType<typeof getProfilingGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.profilingGroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProfilingGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.profilingGroups.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{resourceArn}', toValue(params)] as const
}

export function getTagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>) {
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
        .profilingGroups(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.profilingGroups>['policy']>[0]>,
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
        .profilingGroups(toValue(params))
        .policy(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.profilingGroups>['policy']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.profilingGroups>['notificationConfiguration']>[0]
  >,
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
        .profilingGroups(toValue(params))
        .notificationConfiguration(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.profilingGroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.profilingGroups>['notificationConfiguration']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.internal.profilingGroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.internal.profilingGroups>['anomalies']>[0]
  >,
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
        .profilingGroups(toValue(params))
        .anomalies(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.internal.profilingGroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.internal.profilingGroups>['anomalies']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
