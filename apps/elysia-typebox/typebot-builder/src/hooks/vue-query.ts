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

export function getCredentialsKey() {
  return ['credentials'] as const
}

export function getEmailsKey() {
  return ['emails'] as const
}

export function getMockKey() {
  return ['mock'] as const
}

export function getResendKey() {
  return ['resend'] as const
}

export function getS3Key() {
  return ['s3'] as const
}

export function getStripeKey() {
  return ['stripe'] as const
}

export function getTypebotsKey() {
  return ['typebots'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getV3Key() {
  return ['v3'] as const
}

export function getBlockTypeKey() {
  return ['{blockType}'] as const
}

export function getV1TypebotsTypebotIdLinkedTypebotsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
) {
  return ['v1', '/v1/typebots/{typebotId}/linkedTypebots', toValue(params)] as const
}

export function getV1TypebotsTypebotIdLinkedTypebotsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TypebotsTypebotIdLinkedTypebotsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .typebots(toValue(params))
        .linkedTypebots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TypebotsTypebotIdLinkedTypebots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TypebotsTypebotIdLinkedTypebotsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TypebotsTypebotIdLinkedTypebotsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .typebots(toValue(params))
          .linkedTypebots.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1TypebotsTypebotIdAnalyticsInDepthDataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.typebots>['analytics']['inDepthData']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/typebots/{typebotId}/analytics/inDepthData', toValue(params), keyArgs] as const
}

export function getV1TypebotsTypebotIdAnalyticsInDepthDataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.typebots>['analytics']['inDepthData']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TypebotsTypebotIdAnalyticsInDepthDataQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .typebots(toValue(params))
        .analytics.inDepthData.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TypebotsTypebotIdAnalyticsInDepthData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['inDepthData']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['inDepthData']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['inDepthData']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['inDepthData']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TypebotsTypebotIdAnalyticsInDepthDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.typebots>['analytics']['inDepthData']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1TypebotsTypebotIdAnalyticsInDepthDataQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .typebots(toValue(params))
          .analytics.inDepthData.get({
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

export function getV1TypebotsTypebotIdAnalyticsStatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.typebots>['analytics']['stats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/typebots/{typebotId}/analytics/stats', toValue(params), keyArgs] as const
}

export function getV1TypebotsTypebotIdAnalyticsStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.typebots>['analytics']['stats']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TypebotsTypebotIdAnalyticsStatsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .typebots(toValue(params))
        .analytics.stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TypebotsTypebotIdAnalyticsStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['stats']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['stats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['stats']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TypebotsTypebotIdAnalyticsStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.typebots>['analytics']['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TypebotsTypebotIdAnalyticsStatsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .typebots(toValue(params))
          .analytics.stats.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1WorkspacesWorkspaceIdSpacesSpaceIdMutationKey() {
  return ['v1', '/v1/workspaces/{workspaceId}/spaces/{spaceId}', 'PATCH'] as const
}

export function getPatchV1WorkspacesWorkspaceIdSpacesSpaceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workspaces>['spaces']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workspaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workspaces>['spaces']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workspaces>['spaces']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.workspaces>['spaces']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.workspaces>['spaces']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1WorkspacesWorkspaceIdSpacesSpaceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .workspaces(toValue(params))
        .spaces(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1WorkspacesWorkspaceIdSpacesSpaceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workspaces>['spaces']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workspaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workspaces>['spaces']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.workspaces>['spaces']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.workspaces>['spaces']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.workspaces>['spaces']>['patch']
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
  const mutationDefaults = getPatchV1WorkspacesWorkspaceIdSpacesSpaceIdMutationOptions<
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

export function getV1WorkspacesQueryKey() {
  return ['v1', '/v1/workspaces'] as const
}

export function getV1WorkspacesQueryOptions(
  options?: Parameters<typeof client.v1.workspaces.get>[0],
) {
  return {
    queryKey: getV1WorkspacesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.workspaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Workspaces<
  TData = Extract<Awaited<ReturnType<typeof client.v1.workspaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.workspaces.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.workspaces.get>>, { error: null }>['data'],
          ReturnType<typeof getV1WorkspacesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.workspaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1WorkspacesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.workspaces.get({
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

export function getPostV1WorkspacesMutationKey() {
  return ['v1', '/v1/workspaces', 'POST'] as const
}

export function getPostV1WorkspacesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.workspaces.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.workspaces.post>[0]
      options?: Parameters<typeof client.v1.workspaces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkspacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workspaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Workspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.workspaces.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.workspaces.post>[0]
            options?: Parameters<typeof client.v1.workspaces.post>[1]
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
  const mutationDefaults = getPostV1WorkspacesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1WorkspacesWorkspaceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workspaces>[0]>,
) {
  return ['v1', '/v1/workspaces/{workspaceId}', toValue(params)] as const
}

export function getV1WorkspacesWorkspaceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workspaces>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkspacesWorkspaceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workspaces(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1WorkspacesWorkspaceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkspacesWorkspaceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workspaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1WorkspacesWorkspaceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workspaces(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1WorkspacesWorkspaceIdMutationKey() {
  return ['v1', '/v1/workspaces/{workspaceId}', 'DELETE'] as const
}

export function getDeleteV1WorkspacesWorkspaceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.workspaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.workspaces>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workspaces>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1WorkspacesWorkspaceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workspaces(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1WorkspacesWorkspaceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workspaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.workspaces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workspaces>['delete']>[1]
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
  const mutationDefaults = getDeleteV1WorkspacesWorkspaceIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1WorkspacesWorkspaceIdMutationKey() {
  return ['v1', '/v1/workspaces/{workspaceId}', 'PATCH'] as const
}

export function getPatchV1WorkspacesWorkspaceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.workspaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workspaces>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workspaces>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1WorkspacesWorkspaceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workspaces(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1WorkspacesWorkspaceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workspaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.workspaces>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workspaces>['patch']>[1]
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
  const mutationDefaults = getPatchV1WorkspacesWorkspaceIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1WorkspacesWorkspaceIdMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workspaces>[0]>,
) {
  return ['v1', '/v1/workspaces/{workspaceId}/members', toValue(params)] as const
}

export function getV1WorkspacesWorkspaceIdMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workspaces>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkspacesWorkspaceIdMembersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workspaces(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1WorkspacesWorkspaceIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['members']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkspacesWorkspaceIdMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workspaces>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1WorkspacesWorkspaceIdMembersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workspaces(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkspacesWorkspaceIdInvitationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workspaces>[0]>,
) {
  return ['v1', '/v1/workspaces/{workspaceId}/invitations', toValue(params)] as const
}

export function getV1WorkspacesWorkspaceIdInvitationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workspaces>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workspaces>['invitations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkspacesWorkspaceIdInvitationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workspaces(toValue(params))
        .invitations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1WorkspacesWorkspaceIdInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['invitations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workspaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['invitations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['invitations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkspacesWorkspaceIdInvitationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workspaces>['invitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1WorkspacesWorkspaceIdInvitationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workspaces(toValue(params))
          .invitations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1TypebotsQueryKey(options: Parameters<typeof client.v1.typebots.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/typebots', keyArgs] as const
}

export function getV1TypebotsQueryOptions(options: Parameters<typeof client.v1.typebots.get>[0]) {
  return {
    queryKey: getV1TypebotsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.typebots.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Typebots<
  TData = Extract<Awaited<ReturnType<typeof client.v1.typebots.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.typebots.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.typebots.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.typebots.get>>, { error: null }>['data'],
          ReturnType<typeof getV1TypebotsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.typebots.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TypebotsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.typebots.get({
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

export function getPostV1TypebotsMutationKey() {
  return ['v1', '/v1/typebots', 'POST'] as const
}

export function getPostV1TypebotsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.typebots.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.typebots.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.typebots.post>[0]
      options?: Parameters<typeof client.v1.typebots.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TypebotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.typebots.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Typebots<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.typebots.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.typebots.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.typebots.post>[0]
            options?: Parameters<typeof client.v1.typebots.post>[1]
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
  const mutationDefaults = getPostV1TypebotsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TypebotsTypebotIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.typebots>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/typebots/{typebotId}', toValue(params), keyArgs] as const
}

export function getV1TypebotsTypebotIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.typebots>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TypebotsTypebotIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .typebots(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TypebotsTypebotId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TypebotsTypebotIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.typebots>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TypebotsTypebotIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .typebots(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1TypebotsTypebotIdMutationKey() {
  return ['v1', '/v1/typebots/{typebotId}', 'DELETE'] as const
}

export function getDeleteV1TypebotsTypebotIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.typebots>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.typebots>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TypebotsTypebotIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.typebots(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TypebotsTypebotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.typebots>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.typebots>['delete']>[1]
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
  const mutationDefaults = getDeleteV1TypebotsTypebotIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1TypebotsTypebotIdMutationKey() {
  return ['v1', '/v1/typebots/{typebotId}', 'PATCH'] as const
}

export function getPatchV1TypebotsTypebotIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.typebots>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.typebots>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1TypebotsTypebotIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.typebots(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1TypebotsTypebotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.typebots>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.typebots>['patch']>[1]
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
  const mutationDefaults = getPatchV1TypebotsTypebotIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1TypebotsTypebotIdPublishMutationKey() {
  return ['v1', '/v1/typebots/{typebotId}/publish', 'POST'] as const
}

export function getPostV1TypebotsTypebotIdPublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.typebots>['publish']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.typebots>['publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TypebotsTypebotIdPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.typebots(toValue(params)).publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TypebotsTypebotIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publish']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.typebots>['publish']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.typebots>['publish']['post']>[1]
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
  const mutationDefaults = getPostV1TypebotsTypebotIdPublishMutationOptions<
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

export function getPostV1TypebotsTypebotIdUnpublishMutationKey() {
  return ['v1', '/v1/typebots/{typebotId}/unpublish', 'POST'] as const
}

export function getPostV1TypebotsTypebotIdUnpublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['unpublish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['unpublish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.typebots>['unpublish']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.typebots>['unpublish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TypebotsTypebotIdUnpublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .typebots(toValue(params))
        .unpublish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TypebotsTypebotIdUnpublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['unpublish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['unpublish']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.typebots>['unpublish']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.typebots>['unpublish']['post']>[1]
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
  const mutationDefaults = getPostV1TypebotsTypebotIdUnpublishMutationOptions<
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

export function getV1TypebotsTypebotIdPublishedTypebotQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/typebots/{typebotId}/publishedTypebot', toValue(params), keyArgs] as const
}

export function getV1TypebotsTypebotIdPublishedTypebotQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TypebotsTypebotIdPublishedTypebotQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .typebots(toValue(params))
        .publishedTypebot.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TypebotsTypebotIdPublishedTypebot<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TypebotsTypebotIdPublishedTypebotQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1TypebotsTypebotIdPublishedTypebotQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .typebots(toValue(params))
          .publishedTypebot.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1TypebotsImportMutationKey() {
  return ['v1', '/v1/typebots/import', 'POST'] as const
}

export function getPostV1TypebotsImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.typebots.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.typebots.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.typebots.import.post>[0]
      options?: Parameters<typeof client.v1.typebots.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TypebotsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.typebots.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TypebotsImport<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.typebots.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.typebots.import.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.typebots.import.post>[0]
            options?: Parameters<typeof client.v1.typebots.import.post>[1]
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
  const mutationDefaults = getPostV1TypebotsImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TypebotsTypebotIdWebhookBlocksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
) {
  return ['v1', '/v1/typebots/{typebotId}/webhookBlocks', toValue(params)] as const
}

export function getV1TypebotsTypebotIdWebhookBlocksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TypebotsTypebotIdWebhookBlocksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .typebots(toValue(params))
        .webhookBlocks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TypebotsTypebotIdWebhookBlocks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TypebotsTypebotIdWebhookBlocksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TypebotsTypebotIdWebhookBlocksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .typebots(toValue(params))
          .webhookBlocks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']>[0]>,
) {
  return [
    'v1',
    '/v1/typebots/{typebotId}/webhookBlocks/{blockId}/getResultExample',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['getResultExample']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .typebots(toValue(params))
        .webhookBlocks(toValue(params2))
        .getResultExample.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExample<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.typebots>['webhookBlocks']
        >['getResultExample']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.typebots>['webhookBlocks']
        >['getResultExample']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.typebots>['webhookBlocks']
                >['getResultExample']['get']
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
                  ReturnType<typeof client.v1.typebots>['webhookBlocks']
                >['getResultExample']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['getResultExample']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .typebots(toValue(params))
          .webhookBlocks(toValue(params2))
          .getResultExample.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribeMutationKey() {
  return ['v1', '/v1/typebots/{typebotId}/webhookBlocks/{blockId}/subscribe', 'POST'] as const
}

export function getPostV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['subscribe']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['subscribe']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['subscribe']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['subscribe']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .typebots(toValue(params))
        .webhookBlocks(toValue(params2))
        .subscribe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribe<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['subscribe']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.typebots>['webhookBlocks']
                >['subscribe']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.typebots>['webhookBlocks']
              >['subscribe']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.typebots>['webhookBlocks']
              >['subscribe']['post']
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
  const mutationDefaults = getPostV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribeMutationOptions<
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

export function getPostV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribeMutationKey() {
  return ['v1', '/v1/typebots/{typebotId}/webhookBlocks/{blockId}/unsubscribe', 'POST'] as const
}

export function getPostV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['unsubscribe']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['unsubscribe']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['unsubscribe']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['unsubscribe']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .typebots(toValue(params))
        .webhookBlocks(toValue(params2))
        .unsubscribe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribe<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['unsubscribe']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.typebots>['webhookBlocks']
                >['unsubscribe']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.typebots>['webhookBlocks']
              >['unsubscribe']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.typebots>['webhookBlocks']
              >['unsubscribe']['post']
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
  const mutationDefaults = getPostV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribeMutationOptions<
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

export function getV1TypebotsTypebotIdResultsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.typebots>['results']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/typebots/{typebotId}/results', toValue(params), keyArgs] as const
}

export function getV1TypebotsTypebotIdResultsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.typebots>['results']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TypebotsTypebotIdResultsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .typebots(toValue(params))
        .results.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TypebotsTypebotIdResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TypebotsTypebotIdResultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.typebots>['results']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TypebotsTypebotIdResultsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .typebots(toValue(params))
          .results.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1TypebotsTypebotIdResultsMutationKey() {
  return ['v1', '/v1/typebots/{typebotId}/results', 'DELETE'] as const
}

export function getDeleteV1TypebotsTypebotIdResultsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.typebots>['results']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.typebots>['results']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TypebotsTypebotIdResultsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .typebots(toValue(params))
        .results.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TypebotsTypebotIdResults<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.typebots>['results']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.typebots>['results']['delete']>[1]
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
  const mutationDefaults = getDeleteV1TypebotsTypebotIdResultsMutationOptions<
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

export function getV1TypebotsTypebotIdResultsResultIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.typebots>['results']>[0]>,
) {
  return [
    'v1',
    '/v1/typebots/{typebotId}/results/{resultId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1TypebotsTypebotIdResultsResultIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.typebots>['results']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TypebotsTypebotIdResultsResultIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .typebots(toValue(params))
        .results(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TypebotsTypebotIdResultsResultId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.typebots>['results']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TypebotsTypebotIdResultsResultIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TypebotsTypebotIdResultsResultIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .typebots(toValue(params))
          .results(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1TypebotsTypebotIdResultsResultIdTranscriptQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.typebots>['results']>[0]>,
) {
  return [
    'v1',
    '/v1/typebots/{typebotId}/results/{resultId}/transcript',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1TypebotsTypebotIdResultsResultIdTranscriptQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.typebots>['results']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.typebots>['results']>['transcript']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1TypebotsTypebotIdResultsResultIdTranscriptQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .typebots(toValue(params))
        .results(toValue(params2))
        .transcript.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TypebotsTypebotIdResultsResultIdTranscript<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['transcript']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['transcript']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.typebots>['results']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.typebots>['results']>['transcript']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.typebots>['results']>['transcript']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TypebotsTypebotIdResultsResultIdTranscriptQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.typebots>['results']>['transcript']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1TypebotsTypebotIdResultsResultIdTranscriptQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .typebots(toValue(params))
          .results(toValue(params2))
          .transcript.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1TypebotsTypebotIdResultsResultIdLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.typebots>['results']>[0]>,
) {
  return [
    'v1',
    '/v1/typebots/{typebotId}/results/{resultId}/logs',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1TypebotsTypebotIdResultsResultIdLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.typebots>['results']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.typebots>['results']>['logs']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1TypebotsTypebotIdResultsResultIdLogsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .typebots(toValue(params))
        .results(toValue(params2))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TypebotsTypebotIdResultsResultIdLogs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['logs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.typebots>['results']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.typebots>['results']>['logs']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.typebots>['results']>['logs']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TypebotsTypebotIdResultsResultIdLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.typebots>['results']>['logs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TypebotsTypebotIdResultsResultIdLogsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .typebots(toValue(params))
          .results(toValue(params2))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.typebots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.typebots>['results']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>>[0]
  >,
) {
  return [
    'typebots',
    '/typebots/{typebotId}/results/{resultId}/blocks/{blockId}/{fileName}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.typebots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.typebots>['results']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .typebots(toValue(params))
        .results(toValue(params2))
        .blocks(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTypebotsTypebotIdResultsResultIdBlocksBlockIdFileName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.typebots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.typebots>['results']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>
                >['get']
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
                  ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .typebots(toValue(params))
          .results(toValue(params2))
          .blocks(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ThemeTemplatesQueryKey(
  options: Parameters<typeof client.v1.themeTemplates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/themeTemplates', keyArgs] as const
}

export function getV1ThemeTemplatesQueryOptions(
  options: Parameters<typeof client.v1.themeTemplates.get>[0],
) {
  return {
    queryKey: getV1ThemeTemplatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.themeTemplates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ThemeTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.themeTemplates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.themeTemplates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.themeTemplates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.themeTemplates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ThemeTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.themeTemplates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ThemeTemplatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.themeTemplates.get({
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

export function getPutV1ThemeTemplatesThemeTemplateIdMutationKey() {
  return ['v1', '/v1/themeTemplates/{themeTemplateId}', 'PUT'] as const
}

export function getPutV1ThemeTemplatesThemeTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.themeTemplates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.themeTemplates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.themeTemplates>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.themeTemplates>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.themeTemplates>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ThemeTemplatesThemeTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.themeTemplates(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ThemeTemplatesThemeTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.themeTemplates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.themeTemplates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.themeTemplates>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.themeTemplates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.themeTemplates>['put']>[1]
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
  const mutationDefaults = getPutV1ThemeTemplatesThemeTemplateIdMutationOptions<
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

export function getDeleteV1ThemeTemplatesThemeTemplateIdMutationKey() {
  return ['v1', '/v1/themeTemplates/{themeTemplateId}', 'DELETE'] as const
}

export function getDeleteV1ThemeTemplatesThemeTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.themeTemplates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.themeTemplates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.themeTemplates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.themeTemplates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.themeTemplates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ThemeTemplatesThemeTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.themeTemplates(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ThemeTemplatesThemeTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.themeTemplates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.themeTemplates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.themeTemplates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.themeTemplates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.themeTemplates>['delete']>[1]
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
  const mutationDefaults = getDeleteV1ThemeTemplatesThemeTemplateIdMutationOptions<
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

export function getV1TypebotsTypebotIdCollaboratorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
) {
  return ['v1', '/v1/typebots/{typebotId}/collaborators', toValue(params)] as const
}

export function getV1TypebotsTypebotIdCollaboratorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.typebots>['collaborators']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TypebotsTypebotIdCollaboratorsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .typebots(toValue(params))
        .collaborators.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TypebotsTypebotIdCollaborators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['collaborators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['collaborators']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['collaborators']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['collaborators']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TypebotsTypebotIdCollaboratorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.typebots>['collaborators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TypebotsTypebotIdCollaboratorsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .typebots(toValue(params))
          .collaborators.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1CustomDomainsQueryKey(
  options: Parameters<(typeof client.v1)['custom-domains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/custom-domains', keyArgs] as const
}

export function getV1CustomDomainsQueryOptions(
  options: Parameters<(typeof client.v1)['custom-domains']['get']>[0],
) {
  return {
    queryKey: getV1CustomDomainsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['custom-domains'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1CustomDomains<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['custom-domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['custom-domains']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['custom-domains']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['custom-domains']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CustomDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['custom-domains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CustomDomainsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['custom-domains'].get({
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

export function getPostV1CustomDomainsMutationKey() {
  return ['v1', '/v1/custom-domains', 'POST'] as const
}

export function getPostV1CustomDomainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['custom-domains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['custom-domains']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['custom-domains']['post']>[0]
      options?: Parameters<(typeof client.v1)['custom-domains']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['custom-domains'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomDomains<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['custom-domains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['custom-domains']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['custom-domains']['post']>[0]
            options?: Parameters<(typeof client.v1)['custom-domains']['post']>[1]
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
  const mutationDefaults = getPostV1CustomDomainsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1CustomDomainsNameMutationKey() {
  return ['v1', '/v1/custom-domains/{name}', 'DELETE'] as const
}

export function getDeleteV1CustomDomainsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['custom-domains']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['custom-domains']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['custom-domains']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1CustomDomainsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['custom-domains'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1CustomDomainsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['custom-domains']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v1)['custom-domains']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['custom-domains']>['delete']>[1]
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
  const mutationDefaults = getDeleteV1CustomDomainsNameMutationOptions<TError, TOnMutateResult>(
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

export function getV1CustomDomainsNameVerifyQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['custom-domains']>[0]>,
  options: Parameters<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/custom-domains/{name}/verify', toValue(params), keyArgs] as const
}

export function getV1CustomDomainsNameVerifyQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['custom-domains']>[0]>,
  options: Parameters<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CustomDomainsNameVerifyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['custom-domains'](toValue(params)).verify.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1CustomDomainsNameVerify<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['custom-domains']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CustomDomainsNameVerifyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CustomDomainsNameVerifyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['custom-domains'](toValue(params)).verify.get({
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

export function getV1WhatsappPreviewWebhookQueryKey(
  options: Parameters<typeof client.v1.whatsapp.preview.webhook.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/whatsapp/preview/webhook', keyArgs] as const
}

export function getV1WhatsappPreviewWebhookQueryOptions(
  options: Parameters<typeof client.v1.whatsapp.preview.webhook.get>[0],
) {
  return {
    queryKey: getV1WhatsappPreviewWebhookQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.whatsapp.preview.webhook.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1WhatsappPreviewWebhook<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WhatsappPreviewWebhookQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.whatsapp.preview.webhook.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1WhatsappPreviewWebhookQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.whatsapp.preview.webhook.get({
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

export function getPostV1WhatsappPreviewWebhookMutationKey() {
  return ['v1', '/v1/whatsapp/preview/webhook', 'POST'] as const
}

export function getPostV1WhatsappPreviewWebhookMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.whatsapp.preview.webhook.post>[0]
      options?: Parameters<typeof client.v1.whatsapp.preview.webhook.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WhatsappPreviewWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.whatsapp.preview.webhook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WhatsappPreviewWebhook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.whatsapp.preview.webhook.post>[0]
            options?: Parameters<typeof client.v1.whatsapp.preview.webhook.post>[1]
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
  const mutationDefaults = getPostV1WhatsappPreviewWebhookMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1TypebotsTypebotIdWhatsappStartPreviewMutationKey() {
  return ['v1', '/v1/typebots/{typebotId}/whatsapp/start-preview', 'POST'] as const
}

export function getPostV1TypebotsTypebotIdWhatsappStartPreviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.typebots>['whatsapp']['start-preview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.typebots>['whatsapp']['start-preview']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.typebots>['whatsapp']['start-preview']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.typebots>['whatsapp']['start-preview']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TypebotsTypebotIdWhatsappStartPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .typebots(toValue(params))
        .whatsapp['start-preview'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TypebotsTypebotIdWhatsappStartPreview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.typebots>['whatsapp']['start-preview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.typebots>['whatsapp']['start-preview']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.typebots>['whatsapp']['start-preview']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.typebots>['whatsapp']['start-preview']['post']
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
  const mutationDefaults = getPostV1TypebotsTypebotIdWhatsappStartPreviewMutationOptions<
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

export function getTypebotsTypebotIdWhatsappMediaMediaIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.typebots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.typebots>['whatsapp']['media']>[0]>,
) {
  return [
    'typebots',
    '/typebots/{typebotId}/whatsapp/media/{mediaId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTypebotsTypebotIdWhatsappMediaMediaIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.typebots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.typebots>['whatsapp']['media']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getTypebotsTypebotIdWhatsappMediaMediaIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .typebots(toValue(params))
        .whatsapp.media(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTypebotsTypebotIdWhatsappMediaMediaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.typebots>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.typebots>['whatsapp']['media']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTypebotsTypebotIdWhatsappMediaMediaIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTypebotsTypebotIdWhatsappMediaMediaIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .typebots(toValue(params))
          .whatsapp.media(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTypebotsTypebotIdWhatsappMediaPreviewMediaIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.typebots>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>[0]
  >,
) {
  return [
    'typebots',
    '/typebots/{typebotId}/whatsapp/media/preview/{mediaId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTypebotsTypebotIdWhatsappMediaPreviewMediaIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.typebots>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getTypebotsTypebotIdWhatsappMediaPreviewMediaIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .typebots(toValue(params))
        .whatsapp.media.preview(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTypebotsTypebotIdWhatsappMediaPreviewMediaId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.typebots>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.typebots>['whatsapp']['media']['preview']
                >['get']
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
                  ReturnType<typeof client.typebots>['whatsapp']['media']['preview']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTypebotsTypebotIdWhatsappMediaPreviewMediaIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTypebotsTypebotIdWhatsappMediaPreviewMediaIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .typebots(toValue(params))
          .whatsapp.media.preview(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FoldersFolderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>,
  options: Parameters<ReturnType<typeof client.v1.folders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/folders/{folderId}', toValue(params), keyArgs] as const
}

export function getV1FoldersFolderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>,
  options: Parameters<ReturnType<typeof client.v1.folders>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FoldersFolderIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .folders(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FoldersFolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FoldersFolderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.folders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FoldersFolderIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .folders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1FoldersFolderIdMutationKey() {
  return ['v1', '/v1/folders/{folderId}', 'DELETE'] as const
}

export function getDeleteV1FoldersFolderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.folders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.folders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.folders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1FoldersFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.folders(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1FoldersFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.folders>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.folders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.folders>['delete']>[1]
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
  const mutationDefaults = getDeleteV1FoldersFolderIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1FoldersFolderIdMutationKey() {
  return ['v1', '/v1/folders/{folderId}', 'PATCH'] as const
}

export function getPatchV1FoldersFolderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.folders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.folders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.folders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1FoldersFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.folders(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1FoldersFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.folders>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.folders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.folders>['patch']>[1]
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
  const mutationDefaults = getPatchV1FoldersFolderIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1FoldersQueryKey(options: Parameters<typeof client.v1.folders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/folders', keyArgs] as const
}

export function getV1FoldersQueryOptions(options: Parameters<typeof client.v1.folders.get>[0]) {
  return {
    queryKey: getV1FoldersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.folders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Folders<
  TData = Extract<Awaited<ReturnType<typeof client.v1.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.folders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.folders.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.folders.get>>, { error: null }>['data'],
          ReturnType<typeof getV1FoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1FoldersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.folders.get({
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

export function getPostV1FoldersMutationKey() {
  return ['v1', '/v1/folders', 'POST'] as const
}

export function getPostV1FoldersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.folders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.folders.post>[0]
      options?: Parameters<typeof client.v1.folders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Folders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.folders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.folders.post>[0]
            options?: Parameters<typeof client.v1.folders.post>[1]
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
  const mutationDefaults = getPostV1FoldersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEmailsUnsubscribeMutationKey() {
  return ['emails', '/emails/unsubscribe', 'POST'] as const
}

export function getPostEmailsUnsubscribeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.emails.unsubscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.emails.unsubscribe.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.emails.unsubscribe.post>[0]
      options?: Parameters<typeof client.emails.unsubscribe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailsUnsubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.emails.unsubscribe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailsUnsubscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.emails.unsubscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.emails.unsubscribe.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.emails.unsubscribe.post>[0]
            options?: Parameters<typeof client.emails.unsubscribe.post>[1]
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
  const mutationDefaults = getPostEmailsUnsubscribeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEmailsUnsubscribeResubscribeMutationKey() {
  return ['emails', '/emails/unsubscribe/resubscribe', 'POST'] as const
}

export function getPostEmailsUnsubscribeResubscribeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.emails.unsubscribe.resubscribe.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.emails.unsubscribe.resubscribe.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.emails.unsubscribe.resubscribe.post>[0]
      options?: Parameters<typeof client.emails.unsubscribe.resubscribe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailsUnsubscribeResubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.emails.unsubscribe.resubscribe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailsUnsubscribeResubscribe<
  TError = Exclude<
    Awaited<ReturnType<typeof client.emails.unsubscribe.resubscribe.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.emails.unsubscribe.resubscribe.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.emails.unsubscribe.resubscribe.post>[0]
            options?: Parameters<typeof client.emails.unsubscribe.resubscribe.post>[1]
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
  const mutationDefaults = getPostEmailsUnsubscribeResubscribeMutationOptions<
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

export function getPatchV1UsersMeMutationKey() {
  return ['v1', '/v1/users/me', 'PATCH'] as const
}

export function getPatchV1UsersMeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.users.me.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.users.me.patch>[0]
      options?: Parameters<typeof client.v1.users.me.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1UsersMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.users.me.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1UsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.users.me.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.users.me.patch>[0]
            options?: Parameters<typeof client.v1.users.me.patch>[1]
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
  const mutationDefaults = getPatchV1UsersMeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1UsersMeApiTokensQueryKey() {
  return ['v1', '/v1/users/me/api-tokens'] as const
}

export function getV1UsersMeApiTokensQueryOptions(
  options?: Parameters<(typeof client.v1.users.me)['api-tokens']['get']>[0],
) {
  return {
    queryKey: getV1UsersMeApiTokensQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.users.me['api-tokens'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1UsersMeApiTokens<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UsersMeApiTokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.users.me)['api-tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1UsersMeApiTokensQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.users.me['api-tokens'].get({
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

export function getPostV1UsersMeApiTokensMutationKey() {
  return ['v1', '/v1/users/me/api-tokens', 'POST'] as const
}

export function getPostV1UsersMeApiTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.users.me)['api-tokens']['post']>[0]
      options?: Parameters<(typeof client.v1.users.me)['api-tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UsersMeApiTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.users.me['api-tokens'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1UsersMeApiTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1.users.me)['api-tokens']['post']>[0]
            options?: Parameters<(typeof client.v1.users.me)['api-tokens']['post']>[1]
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
  const mutationDefaults = getPostV1UsersMeApiTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1UsersMeApiTokensTokenIdMutationKey() {
  return ['v1', '/v1/users/me/api-tokens/{tokenId}', 'DELETE'] as const
}

export function getDeleteV1UsersMeApiTokensTokenIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.users.me)['api-tokens']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1.users.me)['api-tokens']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.users.me)['api-tokens']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1.users.me)['api-tokens']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.users.me)['api-tokens']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1UsersMeApiTokensTokenIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.users.me['api-tokens'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1UsersMeApiTokensTokenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.users.me)['api-tokens']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.users.me)['api-tokens']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1.users.me)['api-tokens']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.v1.users.me)['api-tokens']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1.users.me)['api-tokens']>['delete']>[1]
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
  const mutationDefaults = getDeleteV1UsersMeApiTokensTokenIdMutationOptions<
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

export function getPostMockFailMutationKey() {
  return ['mock', '/mock/fail', 'POST'] as const
}

export function getPostMockFailMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mock.fail.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mock.fail.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.mock.fail.post>[0]
      options?: Parameters<typeof client.mock.fail.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMockFailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mock.fail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMockFail<
  TError = Exclude<Awaited<ReturnType<typeof client.mock.fail.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.mock.fail.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.mock.fail.post>[0]
            options?: Parameters<typeof client.mock.fail.post>[1]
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
  const mutationDefaults = getPostMockFailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMockMirrorBodyMutationKey() {
  return ['mock', '/mock/mirror-body', 'POST'] as const
}

export function getPostMockMirrorBodyMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.mock)['mirror-body']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.mock)['mirror-body']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.mock)['mirror-body']['post']>[0]
      options?: Parameters<(typeof client.mock)['mirror-body']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMockMirrorBodyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mock['mirror-body'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMockMirrorBody<
  TError = Exclude<Awaited<ReturnType<(typeof client.mock)['mirror-body']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.mock)['mirror-body']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.mock)['mirror-body']['post']>[0]
            options?: Parameters<(typeof client.mock)['mirror-body']['post']>[1]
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
  const mutationDefaults = getPostMockMirrorBodyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getS3PrivateRestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.s3.private>[0]>,
) {
  return ['s3', '/s3/private/{rest}', toValue(params)] as const
}

export function getS3PrivateRestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.s3.private>[0]>,
  options?: Parameters<ReturnType<typeof client.s3.private>['get']>[0],
) {
  return {
    queryKey: computed(() => getS3PrivateRestQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.s3
        .private(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useS3PrivateRest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.s3.private>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.s3.private>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.s3.private>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.s3.private>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.s3.private>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getS3PrivateRestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.s3.private>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getS3PrivateRestQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.s3
          .private(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3GenerateUploadUrlMutationKey() {
  return ['v3', '/v3/generate-upload-url', 'POST'] as const
}

export function getPostV3GenerateUploadUrlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3)['generate-upload-url']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v3)['generate-upload-url']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v3)['generate-upload-url']['post']>[0]
      options?: Parameters<(typeof client.v3)['generate-upload-url']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3GenerateUploadUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3['generate-upload-url'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3GenerateUploadUrl<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3)['generate-upload-url']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v3)['generate-upload-url']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v3)['generate-upload-url']['post']>[0]
            options?: Parameters<(typeof client.v3)['generate-upload-url']['post']>[1]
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
  const mutationDefaults = getPostV3GenerateUploadUrlMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCredentialsGoogleSheetsConsentUrlQueryKey(
  options: Parameters<(typeof client.credentials)['google-sheets']['consent-url']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['credentials', '/credentials/google-sheets/consent-url', keyArgs] as const
}

export function getCredentialsGoogleSheetsConsentUrlQueryOptions(
  options: Parameters<(typeof client.credentials)['google-sheets']['consent-url']['get']>[0],
) {
  return {
    queryKey: getCredentialsGoogleSheetsConsentUrlQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.credentials['google-sheets']['consent-url'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCredentialsGoogleSheetsConsentUrl<
  TData = Extract<
    Awaited<ReturnType<(typeof client.credentials)['google-sheets']['consent-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.credentials)['google-sheets']['consent-url']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.credentials)['google-sheets']['consent-url']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.credentials)['google-sheets']['consent-url']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCredentialsGoogleSheetsConsentUrlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.credentials)['google-sheets']['consent-url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCredentialsGoogleSheetsConsentUrlQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.credentials['google-sheets']['consent-url'].get({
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

export function getCredentialsGoogleSheetsCallbackQueryKey(
  options: Parameters<(typeof client.credentials)['google-sheets']['callback']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['credentials', '/credentials/google-sheets/callback', keyArgs] as const
}

export function getCredentialsGoogleSheetsCallbackQueryOptions(
  options: Parameters<(typeof client.credentials)['google-sheets']['callback']['get']>[0],
) {
  return {
    queryKey: getCredentialsGoogleSheetsCallbackQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.credentials['google-sheets'].callback.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCredentialsGoogleSheetsCallback<
  TData = Extract<
    Awaited<ReturnType<(typeof client.credentials)['google-sheets']['callback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.credentials)['google-sheets']['callback']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.credentials)['google-sheets']['callback']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.credentials)['google-sheets']['callback']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCredentialsGoogleSheetsCallbackQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.credentials)['google-sheets']['callback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCredentialsGoogleSheetsCallbackQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.credentials['google-sheets'].callback.get({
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

export function getPostResendWebhookMutationKey() {
  return ['resend', '/resend/webhook', 'POST'] as const
}

export function getPostResendWebhookMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.resend.webhook.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.resend.webhook.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.resend.webhook.post>[0]
      options: Parameters<typeof client.resend.webhook.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResendWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resend.webhook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResendWebhook<
  TError = Exclude<Awaited<ReturnType<typeof client.resend.webhook.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.resend.webhook.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.resend.webhook.post>[0]
            options: Parameters<typeof client.resend.webhook.post>[1]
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
  const mutationDefaults = getPostResendWebhookMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SessionsSessionIdContinueChatMutationKey() {
  return ['v1', '/v1/sessions/{sessionId}/continueChat', 'POST'] as const
}

export function getPostV1SessionsSessionIdContinueChatMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['continueChat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.sessions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['continueChat']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.sessions>['continueChat']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.sessions>['continueChat']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SessionsSessionIdContinueChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .sessions(toValue(params))
        .continueChat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SessionsSessionIdContinueChat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['continueChat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['continueChat']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.sessions>['continueChat']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.sessions>['continueChat']['post']>[1]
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
  const mutationDefaults = getPostV1SessionsSessionIdContinueChatMutationOptions<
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

export function getPostV1TypebotsTypebotIdPreviewStartChatMutationKey() {
  return ['v1', '/v1/typebots/{typebotId}/preview/startChat', 'POST'] as const
}

export function getPostV1TypebotsTypebotIdPreviewStartChatMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.typebots>['preview']['startChat']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['preview']['startChat']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.typebots>['preview']['startChat']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.typebots>['preview']['startChat']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TypebotsTypebotIdPreviewStartChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .typebots(toValue(params))
        .preview.startChat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TypebotsTypebotIdPreviewStartChat<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.typebots>['preview']['startChat']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.typebots>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.typebots>['preview']['startChat']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.typebots>['preview']['startChat']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.typebots>['preview']['startChat']['post']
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
  const mutationDefaults = getPostV1TypebotsTypebotIdPreviewStartChatMutationOptions<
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

export function getPostV1TemplatesTemplateSlugPreviewStartChatMutationKey() {
  return ['v1', '/v1/templates/{templateSlug}/preview/startChat', 'POST'] as const
}

export function getPostV1TemplatesTemplateSlugPreviewStartChatMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.templates>['preview']['startChat']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.templates>['preview']['startChat']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.templates>['preview']['startChat']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.templates>['preview']['startChat']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TemplatesTemplateSlugPreviewStartChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .templates(toValue(params))
        .preview.startChat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TemplatesTemplateSlugPreviewStartChat<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.templates>['preview']['startChat']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.templates>['preview']['startChat']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.templates>['preview']['startChat']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.templates>['preview']['startChat']['post']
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
  const mutationDefaults = getPostV1TemplatesTemplateSlugPreviewStartChatMutationOptions<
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

export function getBlockTypeOauthAuthorizeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['oauth']['authorize']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{blockType}', '/{blockType}/oauth/authorize', toValue(params), keyArgs] as const
}

export function getBlockTypeOauthAuthorizeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['oauth']['authorize']['get']>[0],
) {
  return {
    queryKey: computed(() => getBlockTypeOauthAuthorizeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).oauth.authorize.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBlockTypeOauthAuthorize<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['oauth']['authorize']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['oauth']['authorize']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['oauth']['authorize']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['oauth']['authorize']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBlockTypeOauthAuthorizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['oauth']['authorize']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBlockTypeOauthAuthorizeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).oauth.authorize.get({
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

export function getPostStripeWebhookMutationKey() {
  return ['stripe', '/stripe/webhook', 'POST'] as const
}

export function getPostStripeWebhookMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.stripe.webhook.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.stripe.webhook.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.stripe.webhook.post>[0]
      options: Parameters<typeof client.stripe.webhook.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStripeWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stripe.webhook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStripeWebhook<
  TError = Exclude<Awaited<ReturnType<typeof client.stripe.webhook.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.stripe.webhook.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.stripe.webhook.post>[0]
            options: Parameters<typeof client.stripe.webhook.post>[1]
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
  const mutationDefaults = getPostStripeWebhookMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BillingUsageQueryKey(
  options: Parameters<typeof client.v1.billing.usage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/billing/usage', keyArgs] as const
}

export function getV1BillingUsageQueryOptions(
  options: Parameters<typeof client.v1.billing.usage.get>[0],
) {
  return {
    queryKey: getV1BillingUsageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.billing.usage.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1BillingUsage<
  TData = Extract<Awaited<ReturnType<typeof client.v1.billing.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.usage.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.billing.usage.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.billing.usage.get>>, { error: null }>['data'],
          ReturnType<typeof getV1BillingUsageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.billing.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1BillingUsageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.billing.usage.get({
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

export function getV1BillingInvoicesQueryKey(
  options: Parameters<typeof client.v1.billing.invoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/billing/invoices', keyArgs] as const
}

export function getV1BillingInvoicesQueryOptions(
  options: Parameters<typeof client.v1.billing.invoices.get>[0],
) {
  return {
    queryKey: getV1BillingInvoicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.billing.invoices.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1BillingInvoices<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.billing.invoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.invoices.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.billing.invoices.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.billing.invoices.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BillingInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.billing.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1BillingInvoicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.billing.invoices.get({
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
