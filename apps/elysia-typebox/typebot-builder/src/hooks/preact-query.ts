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
  params: Parameters<typeof client.v1.typebots>[0],
) {
  return ['v1', '/v1/typebots/{typebotId}/linkedTypebots', params] as const
}

export function getV1TypebotsTypebotIdLinkedTypebotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: Parameters<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TypebotsTypebotIdLinkedTypebotsQueryKey>
  >({
    queryKey: getV1TypebotsTypebotIdLinkedTypebotsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .typebots(params)
        .linkedTypebots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TypebotsTypebotIdLinkedTypebotsQueryKey>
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
      ...getV1TypebotsTypebotIdLinkedTypebotsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1TypebotsTypebotIdLinkedTypebots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TypebotsTypebotIdLinkedTypebotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1TypebotsTypebotIdLinkedTypebotsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1TypebotsTypebotIdAnalyticsInDepthDataQueryKey(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: Parameters<ReturnType<typeof client.v1.typebots>['analytics']['inDepthData']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/typebots/{typebotId}/analytics/inDepthData', params, keyArgs] as const
}

export function getV1TypebotsTypebotIdAnalyticsInDepthDataQueryOptions<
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
  params: Parameters<typeof client.v1.typebots>[0],
  options?: Parameters<ReturnType<typeof client.v1.typebots>['analytics']['inDepthData']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['inDepthData']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TypebotsTypebotIdAnalyticsInDepthDataQueryKey>
  >({
    queryKey: getV1TypebotsTypebotIdAnalyticsInDepthDataQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .typebots(params)
        .analytics.inDepthData.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['inDepthData']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TypebotsTypebotIdAnalyticsInDepthDataQueryKey>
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
      ...getV1TypebotsTypebotIdAnalyticsInDepthDataQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1TypebotsTypebotIdAnalyticsInDepthData<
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
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['inDepthData']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TypebotsTypebotIdAnalyticsInDepthDataQueryKey>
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
  return useSuspenseQuery(
    {
      ...getV1TypebotsTypebotIdAnalyticsInDepthDataQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1TypebotsTypebotIdAnalyticsStatsQueryKey(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: Parameters<ReturnType<typeof client.v1.typebots>['analytics']['stats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/typebots/{typebotId}/analytics/stats', params, keyArgs] as const
}

export function getV1TypebotsTypebotIdAnalyticsStatsQueryOptions<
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
  params: Parameters<typeof client.v1.typebots>[0],
  options?: Parameters<ReturnType<typeof client.v1.typebots>['analytics']['stats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['stats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TypebotsTypebotIdAnalyticsStatsQueryKey>
  >({
    queryKey: getV1TypebotsTypebotIdAnalyticsStatsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .typebots(params)
        .analytics.stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TypebotsTypebotIdAnalyticsStatsQueryKey>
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
      ...getV1TypebotsTypebotIdAnalyticsStatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1TypebotsTypebotIdAnalyticsStats<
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
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TypebotsTypebotIdAnalyticsStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.typebots>['analytics']['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1TypebotsTypebotIdAnalyticsStatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.v1.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.v1.workspaces>['spaces']>[0],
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
        .workspaces(params)
        .spaces(params2)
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
  params: Parameters<typeof client.v1.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.v1.workspaces>['spaces']>[0],
  options?: {
    mutation?: Omit<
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

export function getV1WorkspacesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.workspaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.workspaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.workspaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkspacesQueryKey>
  >({
    queryKey: getV1WorkspacesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workspaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Workspaces<
  TData = Extract<Awaited<ReturnType<typeof client.v1.workspaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.workspaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.workspaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1WorkspacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Workspaces<
  TData = Extract<Awaited<ReturnType<typeof client.v1.workspaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.workspaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.workspaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1WorkspacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.workspaces.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.workspaces.post>[0]
          options?: Parameters<typeof client.v1.workspaces.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.v1.workspaces>[0],
) {
  return ['v1', '/v1/workspaces/{workspaceId}', params] as const
}

export function getV1WorkspacesWorkspaceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.v1.workspaces>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkspacesWorkspaceIdQueryKey>
  >({
    queryKey: getV1WorkspacesWorkspaceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workspaces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkspacesWorkspaceIdQueryKey>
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
      ...getV1WorkspacesWorkspaceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkspacesWorkspaceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkspacesWorkspaceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workspaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkspacesWorkspaceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v1.workspaces>[0]) {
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
      const { data, error } = await client.v1.workspaces(params).delete(body, options)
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
  params: Parameters<typeof client.v1.workspaces>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v1.workspaces>[0]) {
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
      const { data, error } = await client.v1.workspaces(params).patch(body, options)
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
  params: Parameters<typeof client.v1.workspaces>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v1.workspaces>[0],
) {
  return ['v1', '/v1/workspaces/{workspaceId}/members', params] as const
}

export function getV1WorkspacesWorkspaceIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.v1.workspaces>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkspacesWorkspaceIdMembersQueryKey>
  >({
    queryKey: getV1WorkspacesWorkspaceIdMembersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workspaces(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkspacesWorkspaceIdMembersQueryKey>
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
      ...getV1WorkspacesWorkspaceIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkspacesWorkspaceIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkspacesWorkspaceIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workspaces>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkspacesWorkspaceIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkspacesWorkspaceIdInvitationsQueryKey(
  params: Parameters<typeof client.v1.workspaces>[0],
) {
  return ['v1', '/v1/workspaces/{workspaceId}/invitations', params] as const
}

export function getV1WorkspacesWorkspaceIdInvitationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.v1.workspaces>['invitations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['invitations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkspacesWorkspaceIdInvitationsQueryKey>
  >({
    queryKey: getV1WorkspacesWorkspaceIdInvitationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workspaces(params)
        .invitations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['invitations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkspacesWorkspaceIdInvitationsQueryKey>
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
      ...getV1WorkspacesWorkspaceIdInvitationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkspacesWorkspaceIdInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['invitations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkspacesWorkspaceIdInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workspaces>['invitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkspacesWorkspaceIdInvitationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1TypebotsQueryKey(options: Parameters<typeof client.v1.typebots.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/typebots', keyArgs] as const
}

export function getV1TypebotsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.typebots.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.typebots.get>>['error'], null>,
>(options: Parameters<typeof client.v1.typebots.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.typebots.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1TypebotsQueryKey>
  >({
    queryKey: getV1TypebotsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.typebots.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Typebots<
  TData = Extract<Awaited<ReturnType<typeof client.v1.typebots.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.typebots.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.typebots.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1TypebotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.typebots.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1TypebotsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Typebots<
  TData = Extract<Awaited<ReturnType<typeof client.v1.typebots.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.typebots.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.typebots.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1TypebotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.typebots.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1TypebotsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.typebots.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.typebots.post>[0]
          options?: Parameters<typeof client.v1.typebots.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.v1.typebots>[0],
  options?: Parameters<ReturnType<typeof client.v1.typebots>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/typebots/{typebotId}', params, keyArgs] as const
}

export function getV1TypebotsTypebotIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: Parameters<ReturnType<typeof client.v1.typebots>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TypebotsTypebotIdQueryKey>
  >({
    queryKey: getV1TypebotsTypebotIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .typebots(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TypebotsTypebotIdQueryKey>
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
      ...getV1TypebotsTypebotIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1TypebotsTypebotId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TypebotsTypebotIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.typebots>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1TypebotsTypebotIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v1.typebots>[0]) {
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
      const { data, error } = await client.v1.typebots(params).delete(body, options)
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
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v1.typebots>[0]) {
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
      const { data, error } = await client.v1.typebots(params).patch(body, options)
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
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v1.typebots>[0]) {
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
      const { data, error } = await client.v1.typebots(params).publish.post(body, options)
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
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v1.typebots>[0]) {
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
      const { data, error } = await client.v1.typebots(params).unpublish.post(body, options)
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
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v1.typebots>[0],
  options?: Parameters<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/typebots/{typebotId}/publishedTypebot', params, keyArgs] as const
}

export function getV1TypebotsTypebotIdPublishedTypebotQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: Parameters<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TypebotsTypebotIdPublishedTypebotQueryKey>
  >({
    queryKey: getV1TypebotsTypebotIdPublishedTypebotQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .typebots(params)
        .publishedTypebot.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TypebotsTypebotIdPublishedTypebotQueryKey>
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
      ...getV1TypebotsTypebotIdPublishedTypebotQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1TypebotsTypebotIdPublishedTypebot<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TypebotsTypebotIdPublishedTypebotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1TypebotsTypebotIdPublishedTypebotQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.v1.typebots>[0],
) {
  return ['v1', '/v1/typebots/{typebotId}/webhookBlocks', params] as const
}

export function getV1TypebotsTypebotIdWebhookBlocksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TypebotsTypebotIdWebhookBlocksQueryKey>
  >({
    queryKey: getV1TypebotsTypebotIdWebhookBlocksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .typebots(params)
        .webhookBlocks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TypebotsTypebotIdWebhookBlocksQueryKey>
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
      ...getV1TypebotsTypebotIdWebhookBlocksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1TypebotsTypebotIdWebhookBlocks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TypebotsTypebotIdWebhookBlocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1TypebotsTypebotIdWebhookBlocksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleQueryKey(
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']>[0],
) {
  return [
    'v1',
    '/v1/typebots/{typebotId}/webhookBlocks/{blockId}/getResultExample',
    params,
    params2,
  ] as const
}

export function getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleQueryOptions<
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
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['getResultExample']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleQueryKey>
  >({
    queryKey: getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .typebots(params)
        .webhookBlocks(params2)
        .getResultExample.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleQueryKey>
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
      ...getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExample<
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
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleQueryKey>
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
  return useSuspenseQuery(
    {
      ...getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']>[0],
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
        .typebots(params)
        .webhookBlocks(params2)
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
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']>[0],
  options?: {
    mutation?: Omit<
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
            ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['subscribe']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['subscribe']['post']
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
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']>[0],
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
        .typebots(params)
        .webhookBlocks(params2)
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
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v1.typebots>[0],
  options?: Parameters<ReturnType<typeof client.v1.typebots>['results']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/typebots/{typebotId}/results', params, keyArgs] as const
}

export function getV1TypebotsTypebotIdResultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: Parameters<ReturnType<typeof client.v1.typebots>['results']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TypebotsTypebotIdResultsQueryKey>
  >({
    queryKey: getV1TypebotsTypebotIdResultsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .typebots(params)
        .results.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TypebotsTypebotIdResultsQueryKey>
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
      ...getV1TypebotsTypebotIdResultsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1TypebotsTypebotIdResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TypebotsTypebotIdResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.typebots>['results']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1TypebotsTypebotIdResultsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v1.typebots>[0]) {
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
      const { data, error } = await client.v1.typebots(params).results.delete(body, options)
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
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['results']>[0],
) {
  return ['v1', '/v1/typebots/{typebotId}/results/{resultId}', params, params2] as const
}

export function getV1TypebotsTypebotIdResultsResultIdQueryOptions<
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
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['results']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TypebotsTypebotIdResultsResultIdQueryKey>
  >({
    queryKey: getV1TypebotsTypebotIdResultsResultIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .typebots(params)
        .results(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['results']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TypebotsTypebotIdResultsResultIdQueryKey>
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
      ...getV1TypebotsTypebotIdResultsResultIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1TypebotsTypebotIdResultsResultId<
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
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['results']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TypebotsTypebotIdResultsResultIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1TypebotsTypebotIdResultsResultIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1TypebotsTypebotIdResultsResultIdTranscriptQueryKey(
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['results']>[0],
) {
  return ['v1', '/v1/typebots/{typebotId}/results/{resultId}/transcript', params, params2] as const
}

export function getV1TypebotsTypebotIdResultsResultIdTranscriptQueryOptions<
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
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['results']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.typebots>['results']>['transcript']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getV1TypebotsTypebotIdResultsResultIdTranscriptQueryKey>
  >({
    queryKey: getV1TypebotsTypebotIdResultsResultIdTranscriptQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .typebots(params)
        .results(params2)
        .transcript.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['results']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV1TypebotsTypebotIdResultsResultIdTranscriptQueryKey>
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
      ...getV1TypebotsTypebotIdResultsResultIdTranscriptQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1TypebotsTypebotIdResultsResultIdTranscript<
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
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['results']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getV1TypebotsTypebotIdResultsResultIdTranscriptQueryKey>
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
  return useSuspenseQuery(
    {
      ...getV1TypebotsTypebotIdResultsResultIdTranscriptQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1TypebotsTypebotIdResultsResultIdLogsQueryKey(
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['results']>[0],
) {
  return ['v1', '/v1/typebots/{typebotId}/results/{resultId}/logs', params, params2] as const
}

export function getV1TypebotsTypebotIdResultsResultIdLogsQueryOptions<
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
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['results']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.typebots>['results']>['logs']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['logs']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TypebotsTypebotIdResultsResultIdLogsQueryKey>
  >({
    queryKey: getV1TypebotsTypebotIdResultsResultIdLogsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .typebots(params)
        .results(params2)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['results']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['logs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TypebotsTypebotIdResultsResultIdLogsQueryKey>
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
      ...getV1TypebotsTypebotIdResultsResultIdLogsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1TypebotsTypebotIdResultsResultIdLogs<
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
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['results']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['logs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TypebotsTypebotIdResultsResultIdLogsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getV1TypebotsTypebotIdResultsResultIdLogsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameQueryKey(
  params: Parameters<typeof client.typebots>[0],
  params2: Parameters<ReturnType<typeof client.typebots>['results']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>
  >[0],
) {
  return [
    'typebots',
    '/typebots/{typebotId}/results/{resultId}/blocks/{blockId}/{fileName}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameQueryOptions<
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
  params: Parameters<typeof client.typebots>[0],
  params2: Parameters<ReturnType<typeof client.typebots>['results']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>
    >['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameQueryKey>
  >({
    queryKey: getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .typebots(params)
        .results(params2)
        .blocks(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.typebots>[0],
  params2: Parameters<ReturnType<typeof client.typebots>['results']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>
  >[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameQueryKey>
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
      ...getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTypebotsTypebotIdResultsResultIdBlocksBlockIdFileName<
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
  params: Parameters<typeof client.typebots>[0],
  params2: Parameters<ReturnType<typeof client.typebots>['results']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameQueryKey>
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
  return useSuspenseQuery(
    {
      ...getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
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

export function getV1ThemeTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.themeTemplates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.themeTemplates.get>>['error'], null>,
>(options: Parameters<typeof client.v1.themeTemplates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.themeTemplates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ThemeTemplatesQueryKey>
  >({
    queryKey: getV1ThemeTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.themeTemplates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.themeTemplates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ThemeTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.themeTemplates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1ThemeTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ThemeTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.themeTemplates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.themeTemplates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.themeTemplates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ThemeTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.themeTemplates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1ThemeTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.v1.themeTemplates>[0]) {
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
      const { data, error } = await client.v1.themeTemplates(params).put(body, options)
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
  params: Parameters<typeof client.v1.themeTemplates>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v1.themeTemplates>[0]) {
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
      const { data, error } = await client.v1.themeTemplates(params).delete(body, options)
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
  params: Parameters<typeof client.v1.themeTemplates>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v1.typebots>[0],
) {
  return ['v1', '/v1/typebots/{typebotId}/collaborators', params] as const
}

export function getV1TypebotsTypebotIdCollaboratorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['collaborators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['collaborators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: Parameters<ReturnType<typeof client.v1.typebots>['collaborators']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['collaborators']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TypebotsTypebotIdCollaboratorsQueryKey>
  >({
    queryKey: getV1TypebotsTypebotIdCollaboratorsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .typebots(params)
        .collaborators.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['collaborators']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TypebotsTypebotIdCollaboratorsQueryKey>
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
      ...getV1TypebotsTypebotIdCollaboratorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1TypebotsTypebotIdCollaborators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['collaborators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['collaborators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['collaborators']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TypebotsTypebotIdCollaboratorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.typebots>['collaborators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1TypebotsTypebotIdCollaboratorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getV1CustomDomainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['custom-domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['custom-domains']['get']>>['error'], null>,
>(options: Parameters<(typeof client.v1)['custom-domains']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['custom-domains']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CustomDomainsQueryKey>
  >({
    queryKey: getV1CustomDomainsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['custom-domains'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['custom-domains']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CustomDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['custom-domains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1CustomDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1CustomDomains<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['custom-domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['custom-domains']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['custom-domains']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CustomDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['custom-domains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1CustomDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
>(params: Parameters<(typeof client.v1)['custom-domains']>[0]) {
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
      const { data, error } = await client.v1['custom-domains'](params).delete(body, options)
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
  params: Parameters<(typeof client.v1)['custom-domains']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<(typeof client.v1)['custom-domains']>[0],
  options: Parameters<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/custom-domains/{name}/verify', params, keyArgs] as const
}

export function getV1CustomDomainsNameVerifyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['custom-domains']>[0],
  options: Parameters<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CustomDomainsNameVerifyQueryKey>
  >({
    queryKey: getV1CustomDomainsNameVerifyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['custom-domains'](params).verify.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.v1)['custom-domains']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CustomDomainsNameVerifyQueryKey>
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
      ...getV1CustomDomainsNameVerifyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CustomDomainsNameVerify<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['custom-domains']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CustomDomainsNameVerifyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1CustomDomainsNameVerifyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getV1WhatsappPreviewWebhookQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.whatsapp.preview.webhook.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WhatsappPreviewWebhookQueryKey>
  >({
    queryKey: getV1WhatsappPreviewWebhookQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.whatsapp.preview.webhook.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WhatsappPreviewWebhookQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.whatsapp.preview.webhook.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1WhatsappPreviewWebhookQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1WhatsappPreviewWebhook<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WhatsappPreviewWebhookQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.whatsapp.preview.webhook.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1WhatsappPreviewWebhookQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.v1.typebots>[0]) {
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
        .typebots(params)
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
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.typebots>[0],
  params2: Parameters<ReturnType<typeof client.typebots>['whatsapp']['media']>[0],
) {
  return ['typebots', '/typebots/{typebotId}/whatsapp/media/{mediaId}', params, params2] as const
}

export function getTypebotsTypebotIdWhatsappMediaMediaIdQueryOptions<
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
  params: Parameters<typeof client.typebots>[0],
  params2: Parameters<ReturnType<typeof client.typebots>['whatsapp']['media']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTypebotsTypebotIdWhatsappMediaMediaIdQueryKey>
  >({
    queryKey: getTypebotsTypebotIdWhatsappMediaMediaIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .typebots(params)
        .whatsapp.media(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.typebots>[0],
  params2: Parameters<ReturnType<typeof client.typebots>['whatsapp']['media']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTypebotsTypebotIdWhatsappMediaMediaIdQueryKey>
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
      ...getTypebotsTypebotIdWhatsappMediaMediaIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTypebotsTypebotIdWhatsappMediaMediaId<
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
  params: Parameters<typeof client.typebots>[0],
  params2: Parameters<ReturnType<typeof client.typebots>['whatsapp']['media']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTypebotsTypebotIdWhatsappMediaMediaIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getTypebotsTypebotIdWhatsappMediaMediaIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTypebotsTypebotIdWhatsappMediaPreviewMediaIdQueryKey(
  params: Parameters<typeof client.typebots>[0],
  params2: Parameters<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>[0],
) {
  return [
    'typebots',
    '/typebots/{typebotId}/whatsapp/media/preview/{mediaId}',
    params,
    params2,
  ] as const
}

export function getTypebotsTypebotIdWhatsappMediaPreviewMediaIdQueryOptions<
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
  params: Parameters<typeof client.typebots>[0],
  params2: Parameters<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTypebotsTypebotIdWhatsappMediaPreviewMediaIdQueryKey>
  >({
    queryKey: getTypebotsTypebotIdWhatsappMediaPreviewMediaIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .typebots(params)
        .whatsapp.media.preview(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.typebots>[0],
  params2: Parameters<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTypebotsTypebotIdWhatsappMediaPreviewMediaIdQueryKey>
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
      ...getTypebotsTypebotIdWhatsappMediaPreviewMediaIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTypebotsTypebotIdWhatsappMediaPreviewMediaId<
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
  params: Parameters<typeof client.typebots>[0],
  params2: Parameters<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTypebotsTypebotIdWhatsappMediaPreviewMediaIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getTypebotsTypebotIdWhatsappMediaPreviewMediaIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1FoldersFolderIdQueryKey(
  params: Parameters<typeof client.v1.folders>[0],
  options: Parameters<ReturnType<typeof client.v1.folders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/folders/{folderId}', params, keyArgs] as const
}

export function getV1FoldersFolderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.folders>[0],
  options: Parameters<ReturnType<typeof client.v1.folders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FoldersFolderIdQueryKey>
  >({
    queryKey: getV1FoldersFolderIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .folders(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FoldersFolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.folders>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FoldersFolderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.folders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1FoldersFolderIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1FoldersFolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.folders>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FoldersFolderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.folders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1FoldersFolderIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.v1.folders>[0]) {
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
      const { data, error } = await client.v1.folders(params).delete(body, options)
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
  params: Parameters<typeof client.v1.folders>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v1.folders>[0]) {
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
      const { data, error } = await client.v1.folders(params).patch(body, options)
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
  params: Parameters<typeof client.v1.folders>[0],
  options?: {
    mutation?: Omit<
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

export function getV1FoldersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.folders.get>>['error'], null>,
>(options: Parameters<typeof client.v1.folders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.folders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1FoldersQueryKey>
  >({
    queryKey: getV1FoldersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.folders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Folders<
  TData = Extract<Awaited<ReturnType<typeof client.v1.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.folders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.folders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1FoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1FoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Folders<
  TData = Extract<Awaited<ReturnType<typeof client.v1.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.folders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.folders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1FoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1FoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.folders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.folders.post>[0]
          options?: Parameters<typeof client.v1.folders.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.users.me.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.users.me.patch>[0]
          options?: Parameters<typeof client.v1.users.me.patch>[1]
        },
        TOnMutateResult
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

export function getV1UsersMeApiTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.users.me)['api-tokens']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UsersMeApiTokensQueryKey>
  >({
    queryKey: getV1UsersMeApiTokensQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.users.me['api-tokens'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersMeApiTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.users.me)['api-tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1UsersMeApiTokensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1UsersMeApiTokens<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersMeApiTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.users.me)['api-tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1UsersMeApiTokensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
>(params: Parameters<(typeof client.v1.users.me)['api-tokens']>[0]) {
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
      const { data, error } = await client.v1.users.me['api-tokens'](params).delete(body, options)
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
  params: Parameters<(typeof client.v1.users.me)['api-tokens']>[0],
  options?: {
    mutation?: Omit<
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.mock.fail.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.mock.fail.post>[0]
          options?: Parameters<typeof client.mock.fail.post>[1]
        },
        TOnMutateResult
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

export function getS3PrivateRestQueryKey(params: Parameters<typeof client.s3.private>[0]) {
  return ['s3', '/s3/private/{rest}', params] as const
}

export function getS3PrivateRestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.s3.private>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.s3.private>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.s3.private>[0],
  options?: Parameters<ReturnType<typeof client.s3.private>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.s3.private>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getS3PrivateRestQueryKey>
  >({
    queryKey: getS3PrivateRestQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.s3
        .private(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useS3PrivateRest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.s3.private>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.s3.private>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.s3.private>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.s3.private>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getS3PrivateRestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.s3.private>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getS3PrivateRestQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseS3PrivateRest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.s3.private>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.s3.private>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.s3.private>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.s3.private>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getS3PrivateRestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.s3.private>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getS3PrivateRestQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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

export function getCredentialsGoogleSheetsConsentUrlQueryOptions<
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
>(options: Parameters<(typeof client.credentials)['google-sheets']['consent-url']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.credentials)['google-sheets']['consent-url']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCredentialsGoogleSheetsConsentUrlQueryKey>
  >({
    queryKey: getCredentialsGoogleSheetsConsentUrlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.credentials['google-sheets']['consent-url'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.credentials)['google-sheets']['consent-url']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCredentialsGoogleSheetsConsentUrlQueryKey>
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
      ...getCredentialsGoogleSheetsConsentUrlQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCredentialsGoogleSheetsConsentUrl<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.credentials)['google-sheets']['consent-url']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCredentialsGoogleSheetsConsentUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.credentials)['google-sheets']['consent-url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCredentialsGoogleSheetsConsentUrlQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getCredentialsGoogleSheetsCallbackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.credentials)['google-sheets']['callback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.credentials)['google-sheets']['callback']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.credentials)['google-sheets']['callback']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.credentials)['google-sheets']['callback']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCredentialsGoogleSheetsCallbackQueryKey>
  >({
    queryKey: getCredentialsGoogleSheetsCallbackQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.credentials['google-sheets'].callback.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.credentials)['google-sheets']['callback']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCredentialsGoogleSheetsCallbackQueryKey>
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
      ...getCredentialsGoogleSheetsCallbackQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCredentialsGoogleSheetsCallback<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.credentials)['google-sheets']['callback']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCredentialsGoogleSheetsCallbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.credentials)['google-sheets']['callback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCredentialsGoogleSheetsCallbackQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.resend.webhook.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.resend.webhook.post>[0]
          options: Parameters<typeof client.resend.webhook.post>[1]
        },
        TOnMutateResult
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
>(params: Parameters<typeof client.v1.sessions>[0]) {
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
      const { data, error } = await client.v1.sessions(params).continueChat.post(body, options)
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
  params: Parameters<typeof client.v1.sessions>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v1.typebots>[0]) {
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
      const { data, error } = await client.v1.typebots(params).preview.startChat.post(body, options)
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
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.typebots>['preview']['startChat']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.typebots>['preview']['startChat']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.typebots>['preview']['startChat']['post']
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
>(params: Parameters<typeof client.v1.templates>[0]) {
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
        .templates(params)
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
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['oauth']['authorize']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{blockType}', '/{blockType}/oauth/authorize', params, keyArgs] as const
}

export function getBlockTypeOauthAuthorizeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['oauth']['authorize']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['oauth']['authorize']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['oauth']['authorize']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['oauth']['authorize']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBlockTypeOauthAuthorizeQueryKey>
  >({
    queryKey: getBlockTypeOauthAuthorizeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).oauth.authorize.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['oauth']['authorize']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlockTypeOauthAuthorizeQueryKey>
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
      ...getBlockTypeOauthAuthorizeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBlockTypeOauthAuthorize<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['oauth']['authorize']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['oauth']['authorize']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['oauth']['authorize']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlockTypeOauthAuthorizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['oauth']['authorize']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBlockTypeOauthAuthorizeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.stripe.webhook.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.stripe.webhook.post>[0]
          options: Parameters<typeof client.stripe.webhook.post>[1]
        },
        TOnMutateResult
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

export function getV1BillingUsageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.billing.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.usage.get>>['error'], null>,
>(options: Parameters<typeof client.v1.billing.usage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.billing.usage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1BillingUsageQueryKey>
  >({
    queryKey: getV1BillingUsageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.billing.usage.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1BillingUsage<
  TData = Extract<Awaited<ReturnType<typeof client.v1.billing.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.usage.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.billing.usage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BillingUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.billing.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1BillingUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BillingUsage<
  TData = Extract<Awaited<ReturnType<typeof client.v1.billing.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.usage.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.billing.usage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BillingUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.billing.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1BillingUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1BillingInvoicesQueryKey(
  options: Parameters<typeof client.v1.billing.invoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/billing/invoices', keyArgs] as const
}

export function getV1BillingInvoicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.billing.invoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.invoices.get>>['error'], null>,
>(options: Parameters<typeof client.v1.billing.invoices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.billing.invoices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1BillingInvoicesQueryKey>
  >({
    queryKey: getV1BillingInvoicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.billing.invoices.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.billing.invoices.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BillingInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.billing.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1BillingInvoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BillingInvoices<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.billing.invoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.invoices.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.billing.invoices.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BillingInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.billing.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1BillingInvoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
