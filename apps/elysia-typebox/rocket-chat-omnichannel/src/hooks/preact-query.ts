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

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1LivechatUsersTypeQueryKey(
  params: Parameters<typeof client.api.v1.livechat.users>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/users/{type}', params, keyArgs] as const
}

export function getApiV1LivechatUsersTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.users>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatUsersTypeQueryKey>
  >({
    queryKey: getApiV1LivechatUsersTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat
        .users(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatUsersType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatUsersTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatUsersTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatUsersType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatUsersTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatUsersTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1LivechatUsersTypeMutationKey() {
  return ['api', '/api/v1/livechat/users/{type}', 'POST'] as const
}

export function getPostApiV1LivechatUsersTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.users>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.livechat.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.users>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.livechat.users>['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.livechat.users>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatUsersTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.users(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatUsersType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.users>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.livechat.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.users>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.livechat.users>['post']>[0]
          options: Parameters<ReturnType<typeof client.api.v1.livechat.users>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatUsersTypeMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1LivechatUsersTypeIdQueryKey(
  params: Parameters<typeof client.api.v1.livechat.users>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.livechat.users>>[0],
) {
  return ['api', '/api/v1/livechat/users/{type}/{_id}', params, params2] as const
}

export function getApiV1LivechatUsersTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.users>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.livechat.users>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatUsersTypeIdQueryKey>
  >({
    queryKey: getApiV1LivechatUsersTypeIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat
        .users(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatUsersTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.users>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.livechat.users>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatUsersTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatUsersTypeIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatUsersTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.users>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.livechat.users>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatUsersTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatUsersTypeIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1LivechatUsersTypeIdMutationKey() {
  return ['api', '/api/v1/livechat/users/{type}/{_id}', 'DELETE'] as const
}

export function getDeleteApiV1LivechatUsersTypeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.livechat.users>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.livechat.users>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1LivechatUsersTypeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat
        .users(params)(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1LivechatUsersTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.livechat.users>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.livechat.users>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.livechat.users>>['delete']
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
  const mutationDefaults = getDeleteApiV1LivechatUsersTypeIdMutationOptions<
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

export function getApiV1LivechatAgentInfoRidTokenQueryKey(
  params: Parameters<(typeof client.api.v1.livechat)['agent.info']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>[0],
) {
  return ['api', '/api/v1/livechat/agent.info/{rid}/{token}', params, params2] as const
}

export function getApiV1LivechatAgentInfoRidTokenQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['agent.info']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAgentInfoRidTokenQueryKey>
  >({
    queryKey: getApiV1LivechatAgentInfoRidTokenQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat['agent.info'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAgentInfoRidToken<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['agent.info']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAgentInfoRidTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1LivechatAgentInfoRidTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAgentInfoRidToken<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['agent.info']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAgentInfoRidTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.info']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAgentInfoRidTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAgentNextTokenQueryKey(
  params: Parameters<(typeof client.api.v1.livechat)['agent.next']>[0],
) {
  return ['api', '/api/v1/livechat/agent.next/{token}', params] as const
}

export function getApiV1LivechatAgentNextTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.next']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.next']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['agent.next']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1.livechat)['agent.next']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.next']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAgentNextTokenQueryKey>
  >({
    queryKey: getApiV1LivechatAgentNextTokenQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat['agent.next'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAgentNextToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.next']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.next']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['agent.next']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.next']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAgentNextTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1.livechat)['agent.next']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1LivechatAgentNextTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAgentNextToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.next']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.next']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['agent.next']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['agent.next']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAgentNextTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1.livechat)['agent.next']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAgentNextTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1LivechatAgentsSaveInfoMutationKey() {
  return ['api', '/api/v1/livechat/agents.saveInfo', 'POST'] as const
}

export function getPostApiV1LivechatAgentsSaveInfoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['agents.saveInfo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['agents.saveInfo']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['agents.saveInfo']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['agents.saveInfo']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatAgentsSaveInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['agents.saveInfo'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatAgentsSaveInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['agents.saveInfo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['agents.saveInfo']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['agents.saveInfo']['post']>[0]
          options: Parameters<(typeof client.api.v1.livechat)['agents.saveInfo']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatAgentsSaveInfoMutationOptions<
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

export function getPostApiV1LivechatAgentStatusMutationKey() {
  return ['api', '/api/v1/livechat/agent.status', 'POST'] as const
}

export function getPostApiV1LivechatAgentStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['agent.status']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['agent.status']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['agent.status']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['agent.status']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatAgentStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['agent.status'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatAgentStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['agent.status']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['agent.status']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['agent.status']['post']>[0]
          options: Parameters<(typeof client.api.v1.livechat)['agent.status']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatAgentStatusMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1OmnichannelContactQueryKey(
  options: Parameters<typeof client.api.v1.omnichannel.contact.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/omnichannel/contact', keyArgs] as const
}

export function getApiV1OmnichannelContactQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.omnichannel.contact.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.omnichannel.contact.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.omnichannel.contact.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.omnichannel.contact.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1OmnichannelContactQueryKey>
  >({
    queryKey: getApiV1OmnichannelContactQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.omnichannel.contact.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1OmnichannelContact<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.omnichannel.contact.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.omnichannel.contact.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.omnichannel.contact.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1OmnichannelContactQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.omnichannel.contact.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1OmnichannelContactQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1OmnichannelContact<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.omnichannel.contact.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.omnichannel.contact.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.omnichannel.contact.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1OmnichannelContactQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.omnichannel.contact.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1OmnichannelContactQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1OmnichannelContactMutationKey() {
  return ['api', '/api/v1/omnichannel/contact', 'POST'] as const
}

export function getPostApiV1OmnichannelContactMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.omnichannel.contact.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.omnichannel.contact.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.omnichannel.contact.post>[0]
      options: Parameters<typeof client.api.v1.omnichannel.contact.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1OmnichannelContactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.omnichannel.contact.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1OmnichannelContact<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.omnichannel.contact.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.omnichannel.contact.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.omnichannel.contact.post>[0]
          options: Parameters<typeof client.api.v1.omnichannel.contact.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1OmnichannelContactMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1OmnichannelContactSearchQueryKey(
  options: Parameters<(typeof client.api.v1.omnichannel)['contact.search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/omnichannel/contact.search', keyArgs] as const
}

export function getApiV1OmnichannelContactSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contact.search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contact.search']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.omnichannel)['contact.search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contact.search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1OmnichannelContactSearchQueryKey>
  >({
    queryKey: getApiV1OmnichannelContactSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.omnichannel['contact.search'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1OmnichannelContactSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contact.search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contact.search']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contact.search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1OmnichannelContactSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.omnichannel)['contact.search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1OmnichannelContactSearchQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1OmnichannelContactSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contact.search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contact.search']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contact.search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1OmnichannelContactSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.omnichannel)['contact.search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1OmnichannelContactSearchQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1OmnichannelContactsMutationKey() {
  return ['api', '/api/v1/omnichannel/contacts', 'POST'] as const
}

export function getPostApiV1OmnichannelContactsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.omnichannel.contacts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.omnichannel.contacts.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.omnichannel.contacts.post>[0]
      options: Parameters<typeof client.api.v1.omnichannel.contacts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1OmnichannelContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.omnichannel.contacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1OmnichannelContacts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.omnichannel.contacts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.omnichannel.contacts.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.omnichannel.contacts.post>[0]
          options: Parameters<typeof client.api.v1.omnichannel.contacts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1OmnichannelContactsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1OmnichannelContactsUpdateMutationKey() {
  return ['api', '/api/v1/omnichannel/contacts.update', 'POST'] as const
}

export function getPostApiV1OmnichannelContactsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.omnichannel)['contacts.update']['post']>[0]
      options: Parameters<(typeof client.api.v1.omnichannel)['contacts.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1OmnichannelContactsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.omnichannel['contacts.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1OmnichannelContactsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.omnichannel)['contacts.update']['post']>[0]
          options: Parameters<(typeof client.api.v1.omnichannel)['contacts.update']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1OmnichannelContactsUpdateMutationOptions<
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

export function getPostApiV1OmnichannelContactsConflictsMutationKey() {
  return ['api', '/api/v1/omnichannel/contacts.conflicts', 'POST'] as const
}

export function getPostApiV1OmnichannelContactsConflictsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.conflicts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.conflicts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.omnichannel)['contacts.conflicts']['post']>[0]
      options: Parameters<(typeof client.api.v1.omnichannel)['contacts.conflicts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1OmnichannelContactsConflictsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.omnichannel['contacts.conflicts'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1OmnichannelContactsConflicts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.conflicts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.conflicts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.omnichannel)['contacts.conflicts']['post']>[0]
          options: Parameters<(typeof client.api.v1.omnichannel)['contacts.conflicts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1OmnichannelContactsConflictsMutationOptions<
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

export function getApiV1OmnichannelContactsGetQueryKey(
  options: Parameters<(typeof client.api.v1.omnichannel)['contacts.get']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/omnichannel/contacts.get', keyArgs] as const
}

export function getApiV1OmnichannelContactsGetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.get']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.omnichannel)['contacts.get']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.get']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1OmnichannelContactsGetQueryKey>
  >({
    queryKey: getApiV1OmnichannelContactsGetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.omnichannel['contacts.get'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1OmnichannelContactsGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.get']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.get']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1OmnichannelContactsGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.omnichannel)['contacts.get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1OmnichannelContactsGetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1OmnichannelContactsGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.get']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.get']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1OmnichannelContactsGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.omnichannel)['contacts.get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1OmnichannelContactsGetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1OmnichannelContactsSearchQueryKey(
  options: Parameters<(typeof client.api.v1.omnichannel)['contacts.search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/omnichannel/contacts.search', keyArgs] as const
}

export function getApiV1OmnichannelContactsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.search']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.omnichannel)['contacts.search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1OmnichannelContactsSearchQueryKey>
  >({
    queryKey: getApiV1OmnichannelContactsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.omnichannel['contacts.search'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1OmnichannelContactsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.search']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1OmnichannelContactsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.omnichannel)['contacts.search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1OmnichannelContactsSearchQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1OmnichannelContactsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.search']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1OmnichannelContactsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.omnichannel)['contacts.search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1OmnichannelContactsSearchQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1OmnichannelContactsChannelsQueryKey(
  options: Parameters<(typeof client.api.v1.omnichannel)['contacts.channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/omnichannel/contacts.channels', keyArgs] as const
}

export function getApiV1OmnichannelContactsChannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.channels']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.omnichannel)['contacts.channels']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.channels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1OmnichannelContactsChannelsQueryKey>
  >({
    queryKey: getApiV1OmnichannelContactsChannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.omnichannel['contacts.channels'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1OmnichannelContactsChannels<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.channels']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.channels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1OmnichannelContactsChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.omnichannel)['contacts.channels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1OmnichannelContactsChannelsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1OmnichannelContactsChannels<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.channels']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.channels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1OmnichannelContactsChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.omnichannel)['contacts.channels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1OmnichannelContactsChannelsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1OmnichannelContactsHistoryQueryKey(
  options: Parameters<(typeof client.api.v1.omnichannel)['contacts.history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/omnichannel/contacts.history', keyArgs] as const
}

export function getApiV1OmnichannelContactsHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.history']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.omnichannel)['contacts.history']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1OmnichannelContactsHistoryQueryKey>
  >({
    queryKey: getApiV1OmnichannelContactsHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.omnichannel['contacts.history'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1OmnichannelContactsHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.history']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1OmnichannelContactsHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.omnichannel)['contacts.history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1OmnichannelContactsHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1OmnichannelContactsHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.history']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1OmnichannelContactsHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.omnichannel)['contacts.history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1OmnichannelContactsHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1OmnichannelContactsCheckExistenceQueryKey(
  options: Parameters<(typeof client.api.v1.omnichannel)['contacts.checkExistence']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/omnichannel/contacts.checkExistence', keyArgs] as const
}

export function getApiV1OmnichannelContactsCheckExistenceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.checkExistence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.omnichannel)['contacts.checkExistence']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.omnichannel)['contacts.checkExistence']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.checkExistence']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1OmnichannelContactsCheckExistenceQueryKey>
  >({
    queryKey: getApiV1OmnichannelContactsCheckExistenceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.omnichannel['contacts.checkExistence'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1OmnichannelContactsCheckExistence<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.checkExistence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.omnichannel)['contacts.checkExistence']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.checkExistence']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1OmnichannelContactsCheckExistenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.omnichannel)['contacts.checkExistence']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1OmnichannelContactsCheckExistenceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1OmnichannelContactsCheckExistence<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.checkExistence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.omnichannel)['contacts.checkExistence']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.checkExistence']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1OmnichannelContactsCheckExistenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.omnichannel)['contacts.checkExistence']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1OmnichannelContactsCheckExistenceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1OmnichannelContactsBlockMutationKey() {
  return ['api', '/api/v1/omnichannel/contacts.block', 'POST'] as const
}

export function getPostApiV1OmnichannelContactsBlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.block']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.omnichannel)['contacts.block']['post']>[0]
      options: Parameters<(typeof client.api.v1.omnichannel)['contacts.block']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1OmnichannelContactsBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.omnichannel['contacts.block'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1OmnichannelContactsBlock<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.block']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.omnichannel)['contacts.block']['post']>[0]
          options: Parameters<(typeof client.api.v1.omnichannel)['contacts.block']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1OmnichannelContactsBlockMutationOptions<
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

export function getPostApiV1OmnichannelContactsUnblockMutationKey() {
  return ['api', '/api/v1/omnichannel/contacts.unblock', 'POST'] as const
}

export function getPostApiV1OmnichannelContactsUnblockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.unblock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.unblock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.omnichannel)['contacts.unblock']['post']>[0]
      options: Parameters<(typeof client.api.v1.omnichannel)['contacts.unblock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1OmnichannelContactsUnblockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.omnichannel['contacts.unblock'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1OmnichannelContactsUnblock<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.unblock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.omnichannel)['contacts.unblock']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.omnichannel)['contacts.unblock']['post']>[0]
          options: Parameters<(typeof client.api.v1.omnichannel)['contacts.unblock']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1OmnichannelContactsUnblockMutationOptions<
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

export function getApiV1LivechatAnalyticsAgentOverviewQueryKey(
  options: Parameters<(typeof client.api.v1.livechat.analytics)['agent-overview']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/agent-overview', keyArgs] as const
}

export function getApiV1LivechatAnalyticsAgentOverviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat.analytics)['agent-overview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics)['agent-overview']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.livechat.analytics)['agent-overview']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat.analytics)['agent-overview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsAgentOverviewQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsAgentOverviewQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics['agent-overview'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsAgentOverview<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat.analytics)['agent-overview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics)['agent-overview']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat.analytics)['agent-overview']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsAgentOverviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat.analytics)['agent-overview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsAgentOverviewQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsAgentOverview<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat.analytics)['agent-overview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics)['agent-overview']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat.analytics)['agent-overview']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsAgentOverviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat.analytics)['agent-overview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsAgentOverviewQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsOverviewQueryKey(
  options: Parameters<typeof client.api.v1.livechat.analytics.overview.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/overview', keyArgs] as const
}

export function getApiV1LivechatAnalyticsOverviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.analytics.overview.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.analytics.overview.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.livechat.analytics.overview.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.analytics.overview.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsOverviewQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsOverviewQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.overview.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsOverview<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.analytics.overview.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.analytics.overview.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.analytics.overview.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsOverviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.analytics.overview.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsOverviewQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsOverview<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.analytics.overview.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.analytics.overview.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.analytics.overview.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsOverviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.analytics.overview.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsOverviewQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatConfigQueryKey(
  options?: Parameters<typeof client.api.v1.livechat.config.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/config', keyArgs] as const
}

export function getApiV1LivechatConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.config.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.livechat.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatConfigQueryKey>
  >({
    queryKey: getApiV1LivechatConfigQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.config.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.livechat.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1LivechatConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.config.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.livechat.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1LivechatConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1LivechatRoomsQueryKey(
  options: Parameters<typeof client.api.v1.livechat.rooms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/rooms', keyArgs] as const
}

export function getApiV1LivechatRoomsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.rooms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.rooms.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.livechat.rooms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.rooms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatRoomsQueryKey>
  >({
    queryKey: getApiV1LivechatRoomsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.rooms.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatRooms<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.rooms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.rooms.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.rooms.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatRoomsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.rooms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1LivechatRoomsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatRooms<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.rooms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.rooms.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.rooms.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatRoomsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.rooms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1LivechatRoomsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1LivechatRoomQueryKey(
  options: Parameters<typeof client.api.v1.livechat.room.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/room', keyArgs] as const
}

export function getApiV1LivechatRoomQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.room.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.room.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.livechat.room.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.room.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatRoomQueryKey>
  >({
    queryKey: getApiV1LivechatRoomQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.room.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatRoom<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.room.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.room.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.room.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatRoomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.room.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1LivechatRoomQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatRoom<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.room.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.room.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.room.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatRoomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.room.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1LivechatRoomQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1LivechatRoomCloseMutationKey() {
  return ['api', '/api/v1/livechat/room.close', 'POST'] as const
}

export function getPostApiV1LivechatRoomCloseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.close']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['room.close']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['room.close']['post']>[0]
      options?: Parameters<(typeof client.api.v1.livechat)['room.close']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatRoomCloseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['room.close'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatRoomClose<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.close']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['room.close']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['room.close']['post']>[0]
          options?: Parameters<(typeof client.api.v1.livechat)['room.close']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatRoomCloseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1LivechatRoomCloseByUserMutationKey() {
  return ['api', '/api/v1/livechat/room.closeByUser', 'POST'] as const
}

export function getPostApiV1LivechatRoomCloseByUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.closeByUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['room.closeByUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['room.closeByUser']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['room.closeByUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatRoomCloseByUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['room.closeByUser'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatRoomCloseByUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.closeByUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['room.closeByUser']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['room.closeByUser']['post']>[0]
          options: Parameters<(typeof client.api.v1.livechat)['room.closeByUser']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatRoomCloseByUserMutationOptions<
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

export function getApiV1LivechatRoomJoinQueryKey(
  options: Parameters<(typeof client.api.v1.livechat)['room.join']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/room.join', keyArgs] as const
}

export function getApiV1LivechatRoomJoinQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.join']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.join']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.livechat)['room.join']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['room.join']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatRoomJoinQueryKey>
  >({
    queryKey: getApiV1LivechatRoomJoinQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat['room.join'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatRoomJoin<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.join']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.join']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['room.join']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatRoomJoinQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['room.join']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1LivechatRoomJoinQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatRoomJoin<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.join']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.join']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['room.join']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatRoomJoinQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['room.join']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1LivechatRoomJoinQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1LivechatRoomSaveInfoMutationKey() {
  return ['api', '/api/v1/livechat/room.saveInfo', 'POST'] as const
}

export function getPostApiV1LivechatRoomSaveInfoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.saveInfo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['room.saveInfo']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['room.saveInfo']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['room.saveInfo']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatRoomSaveInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['room.saveInfo'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatRoomSaveInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.saveInfo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['room.saveInfo']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['room.saveInfo']['post']>[0]
          options: Parameters<(typeof client.api.v1.livechat)['room.saveInfo']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatRoomSaveInfoMutationOptions<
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

export function getPostApiV1LivechatRoomForwardMutationKey() {
  return ['api', '/api/v1/livechat/room.forward', 'POST'] as const
}

export function getPostApiV1LivechatRoomForwardMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.forward']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['room.forward']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['room.forward']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['room.forward']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatRoomForwardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['room.forward'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatRoomForward<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.forward']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['room.forward']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['room.forward']['post']>[0]
          options: Parameters<(typeof client.api.v1.livechat)['room.forward']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatRoomForwardMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1LivechatTransferHistoryRidQueryKey(
  params: Parameters<(typeof client.api.v1.livechat)['transfer.history']>[0],
  options: Parameters<ReturnType<(typeof client.api.v1.livechat)['transfer.history']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/transfer.history/{rid}', params, keyArgs] as const
}

export function getApiV1LivechatTransferHistoryRidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['transfer.history']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['transfer.history']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['transfer.history']>[0],
  options: Parameters<ReturnType<(typeof client.api.v1.livechat)['transfer.history']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['transfer.history']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatTransferHistoryRidQueryKey>
  >({
    queryKey: getApiV1LivechatTransferHistoryRidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat['transfer.history'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatTransferHistoryRid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['transfer.history']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['transfer.history']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['transfer.history']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1.livechat)['transfer.history']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatTransferHistoryRidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api.v1.livechat)['transfer.history']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatTransferHistoryRidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatTransferHistoryRid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['transfer.history']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['transfer.history']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['transfer.history']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1.livechat)['transfer.history']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatTransferHistoryRidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api.v1.livechat)['transfer.history']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatTransferHistoryRidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1LivechatRoomSurveyMutationKey() {
  return ['api', '/api/v1/livechat/room.survey', 'POST'] as const
}

export function getPostApiV1LivechatRoomSurveyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.survey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['room.survey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['room.survey']['post']>[0]
      options?: Parameters<(typeof client.api.v1.livechat)['room.survey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatRoomSurveyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['room.survey'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatRoomSurvey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.survey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['room.survey']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['room.survey']['post']>[0]
          options?: Parameters<(typeof client.api.v1.livechat)['room.survey']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatRoomSurveyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1LivechatRoomOnHoldMutationKey() {
  return ['api', '/api/v1/livechat/room.onHold', 'POST'] as const
}

export function getPostApiV1LivechatRoomOnHoldMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.onHold']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['room.onHold']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['room.onHold']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['room.onHold']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatRoomOnHoldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['room.onHold'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatRoomOnHold<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.onHold']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['room.onHold']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['room.onHold']['post']>[0]
          options: Parameters<(typeof client.api.v1.livechat)['room.onHold']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatRoomOnHoldMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1LivechatUploadRidMutationKey() {
  return ['api', '/api/v1/livechat/upload/{rid}', 'POST'] as const
}

export function getPostApiV1LivechatUploadRidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.upload>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.livechat.upload>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.upload>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.livechat.upload>['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.livechat.upload>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatUploadRidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.upload(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatUploadRid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.upload>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.livechat.upload>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.upload>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.livechat.upload>['post']>[0]
          options: Parameters<ReturnType<typeof client.api.v1.livechat.upload>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatUploadRidMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1LivechatRoomRidPriorityMutationKey() {
  return ['api', '/api/v1/livechat/room/{rid}/priority', 'POST'] as const
}

export function getPostApiV1LivechatRoomRidPriorityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.room>['priority']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.livechat.room>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.room>['priority']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.livechat.room>['priority']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.livechat.room>['priority']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatRoomRidPriorityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.room(params).priority.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatRoomRidPriority<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.room>['priority']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.livechat.room>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.room>['priority']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.livechat.room>['priority']['post']>[0]
          options: Parameters<ReturnType<typeof client.api.v1.livechat.room>['priority']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatRoomRidPriorityMutationOptions<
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

export function getDeleteApiV1LivechatRoomRidPriorityMutationKey() {
  return ['api', '/api/v1/livechat/room/{rid}/priority', 'DELETE'] as const
}

export function getDeleteApiV1LivechatRoomRidPriorityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.room>['priority']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.livechat.room>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.room>['priority']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.livechat.room>['priority']['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.livechat.room>['priority']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1LivechatRoomRidPriorityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat
        .room(params)
        .priority.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1LivechatRoomRidPriority<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.room>['priority']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.livechat.room>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.room>['priority']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.livechat.room>['priority']['delete']>[0]
          options: Parameters<
            ReturnType<typeof client.api.v1.livechat.room>['priority']['delete']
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
  const mutationDefaults = getDeleteApiV1LivechatRoomRidPriorityMutationOptions<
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

export function getPostApiV1LivechatRoomsRemoveAllClosedRoomsMutationKey() {
  return ['api', '/api/v1/livechat/rooms.removeAllClosedRooms', 'POST'] as const
}

export function getPostApiV1LivechatRoomsRemoveAllClosedRoomsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat)['rooms.removeAllClosedRooms']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['rooms.removeAllClosedRooms']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1.livechat)['rooms.removeAllClosedRooms']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['rooms.removeAllClosedRooms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatRoomsRemoveAllClosedRoomsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['rooms.removeAllClosedRooms'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatRoomsRemoveAllClosedRooms<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat)['rooms.removeAllClosedRooms']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1.livechat)['rooms.removeAllClosedRooms']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.api.v1.livechat)['rooms.removeAllClosedRooms']['post']
          >[0]
          options: Parameters<
            (typeof client.api.v1.livechat)['rooms.removeAllClosedRooms']['post']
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
  const mutationDefaults = getPostApiV1LivechatRoomsRemoveAllClosedRoomsMutationOptions<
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

export function getPostApiV1LivechatRoomsDeleteMutationKey() {
  return ['api', '/api/v1/livechat/rooms.delete', 'POST'] as const
}

export function getPostApiV1LivechatRoomsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['rooms.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['rooms.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['rooms.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['rooms.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatRoomsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['rooms.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatRoomsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['rooms.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['rooms.delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['rooms.delete']['post']>[0]
          options: Parameters<(typeof client.api.v1.livechat)['rooms.delete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatRoomsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1LivechatRoomResumeOnHoldMutationKey() {
  return ['api', '/api/v1/livechat/room.resumeOnHold', 'POST'] as const
}

export function getPostApiV1LivechatRoomResumeOnHoldMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.resumeOnHold']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['room.resumeOnHold']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['room.resumeOnHold']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['room.resumeOnHold']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatRoomResumeOnHoldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['room.resumeOnHold'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatRoomResumeOnHold<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['room.resumeOnHold']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['room.resumeOnHold']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['room.resumeOnHold']['post']>[0]
          options: Parameters<(typeof client.api.v1.livechat)['room.resumeOnHold']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatRoomResumeOnHoldMutationOptions<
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

export function getApiV1LivechatRoomsFiltersQueryKey() {
  return ['api', '/api/v1/livechat/rooms/filters'] as const
}

export function getApiV1LivechatRoomsFiltersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.rooms.filters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.rooms.filters.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.livechat.rooms.filters.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.rooms.filters.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatRoomsFiltersQueryKey>
  >({
    queryKey: getApiV1LivechatRoomsFiltersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.rooms.filters.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatRoomsFilters<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.rooms.filters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.rooms.filters.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.rooms.filters.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatRoomsFiltersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.rooms.filters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1LivechatRoomsFiltersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatRoomsFilters<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.rooms.filters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.rooms.filters.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.rooms.filters.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatRoomsFiltersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.rooms.filters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1LivechatRoomsFiltersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1LivechatVisitorDepartmentTransferMutationKey() {
  return ['api', '/api/v1/livechat/visitor/department.transfer', 'POST'] as const
}

export function getPostApiV1LivechatVisitorDepartmentTransferMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.visitor)['department.transfer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat.visitor)['department.transfer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat.visitor)['department.transfer']['post']>[0]
      options?: Parameters<
        (typeof client.api.v1.livechat.visitor)['department.transfer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatVisitorDepartmentTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.visitor['department.transfer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatVisitorDepartmentTransfer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.visitor)['department.transfer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1.livechat.visitor)['department.transfer']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.api.v1.livechat.visitor)['department.transfer']['post']
          >[0]
          options?: Parameters<
            (typeof client.api.v1.livechat.visitor)['department.transfer']['post']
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
  const mutationDefaults = getPostApiV1LivechatVisitorDepartmentTransferMutationOptions<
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

export function getApiV1LivechatDepartmentQueryKey(
  options: Parameters<typeof client.api.v1.livechat.department.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/department', keyArgs] as const
}

export function getApiV1LivechatDepartmentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.department.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.department.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.livechat.department.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.department.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatDepartmentQueryKey>
  >({
    queryKey: getApiV1LivechatDepartmentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.department.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatDepartment<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.department.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.department.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.department.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatDepartmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.department.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1LivechatDepartmentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatDepartment<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.department.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.department.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.department.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatDepartmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.department.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1LivechatDepartmentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1LivechatDepartmentMutationKey() {
  return ['api', '/api/v1/livechat/department', 'POST'] as const
}

export function getPostApiV1LivechatDepartmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.department.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.department.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.livechat.department.post>[0]
      options: Parameters<typeof client.api.v1.livechat.department.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatDepartmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.department.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatDepartment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.department.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.department.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.livechat.department.post>[0]
          options: Parameters<typeof client.api.v1.livechat.department.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatDepartmentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1LivechatDepartmentIdQueryKey(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/department/{_id}', params, keyArgs] as const
}

export function getApiV1LivechatDepartmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatDepartmentIdQueryKey>
  >({
    queryKey: getApiV1LivechatDepartmentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat
        .department(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatDepartmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatDepartmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatDepartmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatDepartmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatDepartmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatDepartmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1LivechatDepartmentIdMutationKey() {
  return ['api', '/api/v1/livechat/department/{_id}', 'PUT'] as const
}

export function getPutApiV1LivechatDepartmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.livechat.department>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.livechat.department>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1LivechatDepartmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.department(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1LivechatDepartmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.livechat.department>['put']>[0]
          options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1LivechatDepartmentIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1LivechatDepartmentIdMutationKey() {
  return ['api', '/api/v1/livechat/department/{_id}', 'DELETE'] as const
}

export function getDeleteApiV1LivechatDepartmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.livechat.department>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.livechat.department>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1LivechatDepartmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.department(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1LivechatDepartmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.livechat.department>['delete']>[0]
          options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1LivechatDepartmentIdMutationOptions<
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

export function getApiV1LivechatDepartmentAutocompleteQueryKey(
  options: Parameters<(typeof client.api.v1.livechat)['department.autocomplete']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/department.autocomplete', keyArgs] as const
}

export function getApiV1LivechatDepartmentAutocompleteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['department.autocomplete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['department.autocomplete']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.livechat)['department.autocomplete']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['department.autocomplete']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatDepartmentAutocompleteQueryKey>
  >({
    queryKey: getApiV1LivechatDepartmentAutocompleteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat['department.autocomplete'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatDepartmentAutocomplete<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['department.autocomplete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['department.autocomplete']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['department.autocomplete']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatDepartmentAutocompleteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['department.autocomplete']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatDepartmentAutocompleteQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatDepartmentAutocomplete<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['department.autocomplete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['department.autocomplete']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['department.autocomplete']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatDepartmentAutocompleteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['department.autocomplete']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatDepartmentAutocompleteQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatDepartmentIdAgentsQueryKey(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['agents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/department/{_id}/agents', params, keyArgs] as const
}

export function getApiV1LivechatDepartmentIdAgentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['agents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.department>['agents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['agents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['agents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatDepartmentIdAgentsQueryKey>
  >({
    queryKey: getApiV1LivechatDepartmentIdAgentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat
        .department(params)
        .agents.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatDepartmentIdAgents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['agents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.department>['agents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.livechat.department>['agents']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatDepartmentIdAgentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['agents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatDepartmentIdAgentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatDepartmentIdAgents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['agents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.department>['agents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.livechat.department>['agents']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatDepartmentIdAgentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['agents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatDepartmentIdAgentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1LivechatDepartmentIdAgentsMutationKey() {
  return ['api', '/api/v1/livechat/department/{_id}/agents', 'POST'] as const
}

export function getPostApiV1LivechatDepartmentIdAgentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.department>['agents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.livechat.department>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['agents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.livechat.department>['agents']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.livechat.department>['agents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatDepartmentIdAgentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat
        .department(params)
        .agents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatDepartmentIdAgents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.department>['agents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.livechat.department>['agents']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.livechat.department>['agents']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.v1.livechat.department>['agents']['post']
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
  const mutationDefaults = getPostApiV1LivechatDepartmentIdAgentsMutationOptions<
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

export function getApiV1LivechatDepartmentListByIdsQueryKey(
  options: Parameters<(typeof client.api.v1.livechat)['department.listByIds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/department.listByIds', keyArgs] as const
}

export function getApiV1LivechatDepartmentListByIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['department.listByIds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['department.listByIds']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.livechat)['department.listByIds']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['department.listByIds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatDepartmentListByIdsQueryKey>
  >({
    queryKey: getApiV1LivechatDepartmentListByIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat['department.listByIds'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatDepartmentListByIds<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['department.listByIds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['department.listByIds']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['department.listByIds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatDepartmentListByIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['department.listByIds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatDepartmentListByIdsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatDepartmentListByIds<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['department.listByIds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['department.listByIds']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['department.listByIds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatDepartmentListByIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['department.listByIds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatDepartmentListByIdsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsDepartmentsAmountOfChatsQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['amount-of-chats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/departments/amount-of-chats', keyArgs] as const
}

export function getApiV1LivechatAnalyticsDepartmentsAmountOfChatsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.departments)['amount-of-chats']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.departments)['amount-of-chats']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['amount-of-chats']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1.livechat.analytics.departments)['amount-of-chats']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsAmountOfChatsQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsDepartmentsAmountOfChatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.departments[
        'amount-of-chats'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsDepartmentsAmountOfChats<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.departments)['amount-of-chats']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.departments)['amount-of-chats']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.departments)['amount-of-chats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsAmountOfChatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.departments)['amount-of-chats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsDepartmentsAmountOfChatsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsDepartmentsAmountOfChats<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.departments)['amount-of-chats']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.departments)['amount-of-chats']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.departments)['amount-of-chats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsAmountOfChatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.departments)['amount-of-chats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsDepartmentsAmountOfChatsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['average-service-time']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/departments/average-service-time', keyArgs] as const
}

export function getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-service-time']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-service-time']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['average-service-time']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.departments)['average-service-time']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.departments[
        'average-service-time'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsDepartmentsAverageServiceTime<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-service-time']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-service-time']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.departments)['average-service-time']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.departments)['average-service-time']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsDepartmentsAverageServiceTime<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-service-time']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-service-time']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.departments)['average-service-time']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.departments)['average-service-time']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['average-chat-duration-time']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/livechat/analytics/departments/average-chat-duration-time',
    keyArgs,
  ] as const
}

export function getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-chat-duration-time']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-chat-duration-time']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['average-chat-duration-time']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.departments)['average-chat-duration-time']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.departments[
        'average-chat-duration-time'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsDepartmentsAverageChatDurationTime<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-chat-duration-time']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-chat-duration-time']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.departments)['average-chat-duration-time']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.departments)['average-chat-duration-time']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsDepartmentsAverageChatDurationTime<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-chat-duration-time']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-chat-duration-time']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.departments)['average-chat-duration-time']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.departments)['average-chat-duration-time']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['total-service-time']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/departments/total-service-time', keyArgs] as const
}

export function getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.departments)['total-service-time']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.departments)['total-service-time']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['total-service-time']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.departments)['total-service-time']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.departments[
        'total-service-time'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsDepartmentsTotalServiceTime<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.departments)['total-service-time']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.departments)['total-service-time']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.departments)['total-service-time']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.departments)['total-service-time']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsDepartmentsTotalServiceTime<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.departments)['total-service-time']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.departments)['total-service-time']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.departments)['total-service-time']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.departments)['total-service-time']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['average-waiting-time']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/departments/average-waiting-time', keyArgs] as const
}

export function getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-waiting-time']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-waiting-time']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['average-waiting-time']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.departments)['average-waiting-time']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.departments[
        'average-waiting-time'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsDepartmentsAverageWaitingTime<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-waiting-time']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-waiting-time']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.departments)['average-waiting-time']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.departments)['average-waiting-time']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsDepartmentsAverageWaitingTime<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-waiting-time']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['average-waiting-time']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.departments)['average-waiting-time']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.departments)['average-waiting-time']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['total-transferred-chats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/departments/total-transferred-chats', keyArgs] as const
}

export function getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['total-transferred-chats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['total-transferred-chats']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['total-transferred-chats']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.departments)['total-transferred-chats']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.departments[
        'total-transferred-chats'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsDepartmentsTotalTransferredChats<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['total-transferred-chats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['total-transferred-chats']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.departments)['total-transferred-chats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.departments)['total-transferred-chats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsDepartmentsTotalTransferredChats<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['total-transferred-chats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['total-transferred-chats']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.departments)['total-transferred-chats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.departments)['total-transferred-chats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['total-abandoned-chats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/departments/total-abandoned-chats', keyArgs] as const
}

export function getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['total-abandoned-chats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['total-abandoned-chats']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['total-abandoned-chats']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.departments)['total-abandoned-chats']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.departments[
        'total-abandoned-chats'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsDepartmentsTotalAbandonedChats<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['total-abandoned-chats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['total-abandoned-chats']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.departments)['total-abandoned-chats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.departments)['total-abandoned-chats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsDepartmentsTotalAbandonedChats<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['total-abandoned-chats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['total-abandoned-chats']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.departments)['total-abandoned-chats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.departments)['total-abandoned-chats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['percentage-abandoned-chats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/livechat/analytics/departments/percentage-abandoned-chats',
    keyArgs,
  ] as const
}

export function getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['percentage-abandoned-chats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['percentage-abandoned-chats']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.departments)['percentage-abandoned-chats']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.departments)['percentage-abandoned-chats']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.departments[
        'percentage-abandoned-chats'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChats<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['percentage-abandoned-chats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['percentage-abandoned-chats']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.departments)['percentage-abandoned-chats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.departments)['percentage-abandoned-chats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChats<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['percentage-abandoned-chats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.departments)['percentage-abandoned-chats']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.departments)['percentage-abandoned-chats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.departments)['percentage-abandoned-chats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatDepartmentsArchivedQueryKey() {
  return ['api', '/api/v1/livechat/departments/archived'] as const
}

export function getApiV1LivechatDepartmentsArchivedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.departments.archived.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.departments.archived.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.livechat.departments.archived.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.departments.archived.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatDepartmentsArchivedQueryKey>
  >({
    queryKey: getApiV1LivechatDepartmentsArchivedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.departments.archived.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatDepartmentsArchived<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.departments.archived.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.departments.archived.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.departments.archived.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatDepartmentsArchivedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.departments.archived.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatDepartmentsArchivedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatDepartmentsArchived<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.departments.archived.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.departments.archived.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.departments.archived.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatDepartmentsArchivedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.departments.archived.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatDepartmentsArchivedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1LivechatDepartmentIdArchiveMutationKey() {
  return ['api', '/api/v1/livechat/department/{_id}/archive', 'POST'] as const
}

export function getPostApiV1LivechatDepartmentIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.department>['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.livechat.department>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.department>['archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.livechat.department>['archive']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.api.v1.livechat.department>['archive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatDepartmentIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat
        .department(params)
        .archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatDepartmentIdArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.department>['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.livechat.department>['archive']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v1.livechat.department>['archive']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.v1.livechat.department>['archive']['post']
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
  const mutationDefaults = getPostApiV1LivechatDepartmentIdArchiveMutationOptions<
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

export function getPostApiV1LivechatDepartmentIdUnarchiveMutationKey() {
  return ['api', '/api/v1/livechat/department/{_id}/unarchive', 'POST'] as const
}

export function getPostApiV1LivechatDepartmentIdUnarchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.department>['unarchive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.livechat.department>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.livechat.department>['unarchive']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.livechat.department>['unarchive']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.v1.livechat.department>['unarchive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatDepartmentIdUnarchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat
        .department(params)
        .unarchive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatDepartmentIdUnarchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.department>['unarchive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.livechat.department>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.livechat.department>['unarchive']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v1.livechat.department>['unarchive']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.v1.livechat.department>['unarchive']['post']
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
  const mutationDefaults = getPostApiV1LivechatDepartmentIdUnarchiveMutationOptions<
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

export function getApiV1LivechatDepartmentIsDepartmentCreationAvailableQueryKey() {
  return ['api', '/api/v1/livechat/department/isDepartmentCreationAvailable'] as const
}

export function getApiV1LivechatDepartmentIsDepartmentCreationAvailableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.department.isDepartmentCreationAvailable.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.v1.livechat.department.isDepartmentCreationAvailable.get>
    >['error'],
    null
  >,
>(
  options: Parameters<
    typeof client.api.v1.livechat.department.isDepartmentCreationAvailable.get
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<typeof client.api.v1.livechat.department.isDepartmentCreationAvailable.get>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatDepartmentIsDepartmentCreationAvailableQueryKey>
  >({
    queryKey: getApiV1LivechatDepartmentIsDepartmentCreationAvailableQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } =
        await client.api.v1.livechat.department.isDepartmentCreationAvailable.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatDepartmentIsDepartmentCreationAvailable<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.department.isDepartmentCreationAvailable.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.v1.livechat.department.isDepartmentCreationAvailable.get>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.api.v1.livechat.department.isDepartmentCreationAvailable.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatDepartmentIsDepartmentCreationAvailableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      typeof client.api.v1.livechat.department.isDepartmentCreationAvailable.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatDepartmentIsDepartmentCreationAvailableQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatDepartmentIsDepartmentCreationAvailable<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.department.isDepartmentCreationAvailable.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.v1.livechat.department.isDepartmentCreationAvailable.get>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.api.v1.livechat.department.isDepartmentCreationAvailable.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatDepartmentIsDepartmentCreationAvailableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      typeof client.api.v1.livechat.department.isDepartmentCreationAvailable.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatDepartmentIsDepartmentCreationAvailableQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1LivechatCustomFieldsSaveMutationKey() {
  return ['api', '/api/v1/livechat/custom-fields.save', 'POST'] as const
}

export function getPostApiV1LivechatCustomFieldsSaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields.save']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields.save']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['custom-fields.save']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['custom-fields.save']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatCustomFieldsSaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['custom-fields.save'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatCustomFieldsSave<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields.save']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields.save']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['custom-fields.save']['post']>[0]
          options: Parameters<(typeof client.api.v1.livechat)['custom-fields.save']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatCustomFieldsSaveMutationOptions<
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

export function getPostApiV1LivechatCustomFieldMutationKey() {
  return ['api', '/api/v1/livechat/custom.field', 'POST'] as const
}

export function getPostApiV1LivechatCustomFieldMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['custom.field']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['custom.field']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['custom.field']['post']>[0]
      options?: Parameters<(typeof client.api.v1.livechat)['custom.field']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatCustomFieldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['custom.field'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatCustomField<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['custom.field']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['custom.field']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['custom.field']['post']>[0]
          options?: Parameters<(typeof client.api.v1.livechat)['custom.field']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatCustomFieldMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1LivechatCustomFieldsMutationKey() {
  return ['api', '/api/v1/livechat/custom.fields', 'POST'] as const
}

export function getPostApiV1LivechatCustomFieldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['custom.fields']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['custom.fields']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['custom.fields']['post']>[0]
      options?: Parameters<(typeof client.api.v1.livechat)['custom.fields']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatCustomFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['custom.fields'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatCustomFields<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['custom.fields']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['custom.fields']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['custom.fields']['post']>[0]
          options?: Parameters<(typeof client.api.v1.livechat)['custom.fields']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatCustomFieldsMutationOptions<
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

export function getApiV1LivechatCustomFieldsQueryKey(
  options: Parameters<(typeof client.api.v1.livechat)['custom-fields']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/custom-fields', keyArgs] as const
}

export function getApiV1LivechatCustomFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.livechat)['custom-fields']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatCustomFieldsQueryKey>
  >({
    queryKey: getApiV1LivechatCustomFieldsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat['custom-fields'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatCustomFields<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['custom-fields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1LivechatCustomFieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatCustomFields<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['custom-fields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1LivechatCustomFieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1LivechatCustomFieldsIdQueryKey(
  params: Parameters<(typeof client.api.v1.livechat)['custom-fields']>[0],
) {
  return ['api', '/api/v1/livechat/custom-fields/{_id}', params] as const
}

export function getApiV1LivechatCustomFieldsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['custom-fields']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['custom-fields']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['custom-fields']>[0],
  options: Parameters<ReturnType<(typeof client.api.v1.livechat)['custom-fields']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['custom-fields']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatCustomFieldsIdQueryKey>
  >({
    queryKey: getApiV1LivechatCustomFieldsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat['custom-fields'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatCustomFieldsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['custom-fields']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['custom-fields']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['custom-fields']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['custom-fields']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatCustomFieldsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api.v1.livechat)['custom-fields']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatCustomFieldsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatCustomFieldsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['custom-fields']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['custom-fields']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['custom-fields']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['custom-fields']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatCustomFieldsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api.v1.livechat)['custom-fields']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatCustomFieldsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1LivechatCustomFieldsDeleteMutationKey() {
  return ['api', '/api/v1/livechat/custom-fields.delete', 'POST'] as const
}

export function getPostApiV1LivechatCustomFieldsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['custom-fields.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['custom-fields.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatCustomFieldsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['custom-fields.delete'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatCustomFieldsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['custom-fields.delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['custom-fields.delete']['post']>[0]
          options: Parameters<(typeof client.api.v1.livechat)['custom-fields.delete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatCustomFieldsDeleteMutationOptions<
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

export function getPostApiV1LivechatPageVisitedMutationKey() {
  return ['api', '/api/v1/livechat/page.visited', 'POST'] as const
}

export function getPostApiV1LivechatPageVisitedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['page.visited']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['page.visited']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['page.visited']['post']>[0]
      options?: Parameters<(typeof client.api.v1.livechat)['page.visited']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatPageVisitedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['page.visited'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatPageVisited<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['page.visited']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['page.visited']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['page.visited']['post']>[0]
          options?: Parameters<(typeof client.api.v1.livechat)['page.visited']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatPageVisitedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1LivechatTranscriptMutationKey() {
  return ['api', '/api/v1/livechat/transcript', 'POST'] as const
}

export function getPostApiV1LivechatTranscriptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.transcript.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.transcript.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.livechat.transcript.post>[0]
      options?: Parameters<typeof client.api.v1.livechat.transcript.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatTranscriptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.transcript.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatTranscript<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.transcript.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.transcript.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.livechat.transcript.post>[0]
          options?: Parameters<typeof client.api.v1.livechat.transcript.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatTranscriptMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1LivechatTranscriptRidMutationKey() {
  return ['api', '/api/v1/livechat/transcript/{rid}', 'POST'] as const
}

export function getPostApiV1LivechatTranscriptRidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.transcript>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.livechat.transcript>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.transcript>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.livechat.transcript>['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.livechat.transcript>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatTranscriptRidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.transcript(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatTranscriptRid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.transcript>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.livechat.transcript>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.transcript>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.livechat.transcript>['post']>[0]
          options: Parameters<ReturnType<typeof client.api.v1.livechat.transcript>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatTranscriptRidMutationOptions<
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

export function getDeleteApiV1LivechatTranscriptRidMutationKey() {
  return ['api', '/api/v1/livechat/transcript/{rid}', 'DELETE'] as const
}

export function getDeleteApiV1LivechatTranscriptRidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.transcript>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.livechat.transcript>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.transcript>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.livechat.transcript>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.livechat.transcript>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1LivechatTranscriptRidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.transcript(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1LivechatTranscriptRid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.transcript>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.livechat.transcript>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.transcript>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.livechat.transcript>['delete']>[0]
          options: Parameters<ReturnType<typeof client.api.v1.livechat.transcript>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1LivechatTranscriptRidMutationOptions<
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

export function getPostApiV1OmnichannelRidRequestTranscriptMutationKey() {
  return ['api', '/api/v1/omnichannel/{rid}/request-transcript', 'POST'] as const
}

export function getPostApiV1OmnichannelRidRequestTranscriptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.omnichannel>['request-transcript']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.omnichannel>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.omnichannel>['request-transcript']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.omnichannel>['request-transcript']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.v1.omnichannel>['request-transcript']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1OmnichannelRidRequestTranscriptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .omnichannel(params)
        ['request-transcript'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1OmnichannelRidRequestTranscript<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.omnichannel>['request-transcript']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.omnichannel>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.omnichannel>['request-transcript']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v1.omnichannel>['request-transcript']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.v1.omnichannel>['request-transcript']['post']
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
  const mutationDefaults = getPostApiV1OmnichannelRidRequestTranscriptMutationOptions<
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

export function getApiV1LivechatAgentsAgentIdDepartmentsQueryKey(
  params: Parameters<typeof client.api.v1.livechat.agents>[0],
) {
  return ['api', '/api/v1/livechat/agents/{agentId}/departments', params] as const
}

export function getApiV1LivechatAgentsAgentIdDepartmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.agents>['departments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.agents>['departments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.agents>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.agents>['departments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.agents>['departments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAgentsAgentIdDepartmentsQueryKey>
  >({
    queryKey: getApiV1LivechatAgentsAgentIdDepartmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat
        .agents(params)
        .departments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAgentsAgentIdDepartments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.agents>['departments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.agents>['departments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.agents>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.livechat.agents>['departments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAgentsAgentIdDepartmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.agents>['departments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAgentsAgentIdDepartmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAgentsAgentIdDepartments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.agents>['departments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.agents>['departments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.agents>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.livechat.agents>['departments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAgentsAgentIdDepartmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.agents>['departments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAgentsAgentIdDepartmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsAgentsAverageServiceTimeQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.agents)['average-service-time']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/agents/average-service-time', keyArgs] as const
}

export function getApiV1LivechatAnalyticsAgentsAverageServiceTimeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.agents)['average-service-time']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.agents)['average-service-time']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.agents)['average-service-time']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1.livechat.analytics.agents)['average-service-time']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsAgentsAverageServiceTimeQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsAgentsAverageServiceTimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.agents[
        'average-service-time'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsAgentsAverageServiceTime<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.agents)['average-service-time']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.agents)['average-service-time']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.agents)['average-service-time']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsAgentsAverageServiceTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.agents)['average-service-time']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsAgentsAverageServiceTimeQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsAgentsAverageServiceTime<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.agents)['average-service-time']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.agents)['average-service-time']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.agents)['average-service-time']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsAgentsAverageServiceTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.agents)['average-service-time']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsAgentsAverageServiceTimeQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsAgentsTotalServiceTimeQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.agents)['total-service-time']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/agents/total-service-time', keyArgs] as const
}

export function getApiV1LivechatAnalyticsAgentsTotalServiceTimeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.agents)['total-service-time']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.agents)['total-service-time']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.agents)['total-service-time']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1.livechat.analytics.agents)['total-service-time']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsAgentsTotalServiceTimeQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsAgentsTotalServiceTimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.agents[
        'total-service-time'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsAgentsTotalServiceTime<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.agents)['total-service-time']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.agents)['total-service-time']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.agents)['total-service-time']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsAgentsTotalServiceTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.agents)['total-service-time']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsAgentsTotalServiceTimeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsAgentsTotalServiceTime<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.agents)['total-service-time']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.agents)['total-service-time']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.agents)['total-service-time']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsAgentsTotalServiceTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.agents)['total-service-time']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsAgentsTotalServiceTimeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.agents)['available-for-service-history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/livechat/analytics/agents/available-for-service-history',
    keyArgs,
  ] as const
}

export function getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.agents)['available-for-service-history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.agents)['available-for-service-history']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.agents)['available-for-service-history']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.agents)['available-for-service-history']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.agents[
        'available-for-service-history'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsAgentsAvailableForServiceHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.agents)['available-for-service-history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.agents)['available-for-service-history']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.agents)['available-for-service-history']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.agents)['available-for-service-history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsAgentsAvailableForServiceHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.agents)['available-for-service-history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.agents)['available-for-service-history']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.agents)['available-for-service-history']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.agents)['available-for-service-history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAppearanceQueryKey() {
  return ['api', '/api/v1/livechat/appearance'] as const
}

export function getApiV1LivechatAppearanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.appearance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.appearance.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.livechat.appearance.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.appearance.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAppearanceQueryKey>
  >({
    queryKey: getApiV1LivechatAppearanceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.appearance.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAppearance<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.appearance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.appearance.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.appearance.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAppearanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.appearance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1LivechatAppearanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAppearance<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.appearance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.appearance.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.appearance.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAppearanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.appearance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1LivechatAppearanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1LivechatAppearanceMutationKey() {
  return ['api', '/api/v1/livechat/appearance', 'POST'] as const
}

export function getPostApiV1LivechatAppearanceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.appearance.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.appearance.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.livechat.appearance.post>[0]
      options: Parameters<typeof client.api.v1.livechat.appearance.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatAppearanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.appearance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatAppearance<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.appearance.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.appearance.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.livechat.appearance.post>[0]
          options: Parameters<typeof client.api.v1.livechat.appearance.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatAppearanceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1LivechatBusinessHoursQueryKey(
  options: Parameters<(typeof client.api.v1.livechat)['business-hours']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/business-hours', keyArgs] as const
}

export function getApiV1LivechatBusinessHoursQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.livechat)['business-hours']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatBusinessHoursQueryKey>
  >({
    queryKey: getApiV1LivechatBusinessHoursQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat['business-hours'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatBusinessHours<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatBusinessHoursQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['business-hours']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1LivechatBusinessHoursQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatBusinessHours<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatBusinessHoursQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['business-hours']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1LivechatBusinessHoursQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1LivechatBusinessHourQueryKey() {
  return ['api', '/api/v1/livechat/business-hour'] as const
}

export function getApiV1LivechatBusinessHourQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hour']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hour']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.livechat)['business-hour']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hour']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatBusinessHourQueryKey>
  >({
    queryKey: getApiV1LivechatBusinessHourQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat['business-hour'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatBusinessHour<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hour']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hour']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hour']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatBusinessHourQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['business-hour']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1LivechatBusinessHourQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatBusinessHour<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hour']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hour']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hour']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatBusinessHourQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['business-hour']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1LivechatBusinessHourQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1LivechatBusinessHoursRemoveMutationKey() {
  return ['api', '/api/v1/livechat/business-hours.remove', 'POST'] as const
}

export function getPostApiV1LivechatBusinessHoursRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours.remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours.remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['business-hours.remove']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['business-hours.remove']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatBusinessHoursRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['business-hours.remove'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatBusinessHoursRemove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours.remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours.remove']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['business-hours.remove']['post']>[0]
          options: Parameters<(typeof client.api.v1.livechat)['business-hours.remove']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatBusinessHoursRemoveMutationOptions<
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

export function getPostApiV1LivechatBusinessHoursSaveMutationKey() {
  return ['api', '/api/v1/livechat/business-hours.save', 'POST'] as const
}

export function getPostApiV1LivechatBusinessHoursSaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours.save']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours.save']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['business-hours.save']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['business-hours.save']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatBusinessHoursSaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['business-hours.save'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatBusinessHoursSave<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours.save']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['business-hours.save']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['business-hours.save']['post']>[0]
          options: Parameters<(typeof client.api.v1.livechat)['business-hours.save']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatBusinessHoursSaveMutationOptions<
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

export function getApiV1LivechatAnalyticsDashboardsConversationTotalizersQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversation-totalizers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/dashboards/conversation-totalizers', keyArgs] as const
}

export function getApiV1LivechatAnalyticsDashboardsConversationTotalizersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversation-totalizers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversation-totalizers']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversation-totalizers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['conversation-totalizers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsDashboardsConversationTotalizersQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsDashboardsConversationTotalizersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.dashboards[
        'conversation-totalizers'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsDashboardsConversationTotalizers<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversation-totalizers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversation-totalizers']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards)['conversation-totalizers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsConversationTotalizersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards)['conversation-totalizers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsConversationTotalizersQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsDashboardsConversationTotalizers<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversation-totalizers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversation-totalizers']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards)['conversation-totalizers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsConversationTotalizersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards)['conversation-totalizers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsConversationTotalizersQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['agents-productivity-totalizers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/livechat/analytics/dashboards/agents-productivity-totalizers',
    keyArgs,
  ] as const
}

export function getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['agents-productivity-totalizers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['agents-productivity-totalizers']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['agents-productivity-totalizers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['agents-productivity-totalizers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.dashboards[
        'agents-productivity-totalizers'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizers<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['agents-productivity-totalizers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['agents-productivity-totalizers']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards)['agents-productivity-totalizers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards)['agents-productivity-totalizers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizers<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['agents-productivity-totalizers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['agents-productivity-totalizers']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards)['agents-productivity-totalizers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards)['agents-productivity-totalizers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsDashboardsChatsTotalizersQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['chats-totalizers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/dashboards/chats-totalizers', keyArgs] as const
}

export function getApiV1LivechatAnalyticsDashboardsChatsTotalizersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.dashboards)['chats-totalizers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.dashboards)['chats-totalizers']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['chats-totalizers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1.livechat.analytics.dashboards)['chats-totalizers']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsDashboardsChatsTotalizersQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsDashboardsChatsTotalizersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.dashboards[
        'chats-totalizers'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsDashboardsChatsTotalizers<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.dashboards)['chats-totalizers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.dashboards)['chats-totalizers']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards)['chats-totalizers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsChatsTotalizersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards)['chats-totalizers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsChatsTotalizersQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsDashboardsChatsTotalizers<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.dashboards)['chats-totalizers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.analytics.dashboards)['chats-totalizers']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards)['chats-totalizers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsChatsTotalizersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards)['chats-totalizers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsChatsTotalizersQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsDashboardsProductivityTotalizersQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['productivity-totalizers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/dashboards/productivity-totalizers', keyArgs] as const
}

export function getApiV1LivechatAnalyticsDashboardsProductivityTotalizersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['productivity-totalizers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['productivity-totalizers']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['productivity-totalizers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['productivity-totalizers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsDashboardsProductivityTotalizersQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsDashboardsProductivityTotalizersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.dashboards[
        'productivity-totalizers'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsDashboardsProductivityTotalizers<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['productivity-totalizers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['productivity-totalizers']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards)['productivity-totalizers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsProductivityTotalizersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards)['productivity-totalizers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsProductivityTotalizersQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsDashboardsProductivityTotalizers<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['productivity-totalizers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['productivity-totalizers']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards)['productivity-totalizers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsProductivityTotalizersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards)['productivity-totalizers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsProductivityTotalizersQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsDashboardsChartsChatsQueryKey(
  options: Parameters<typeof client.api.v1.livechat.analytics.dashboards.charts.chats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/dashboards/charts/chats', keyArgs] as const
}

export function getApiV1LivechatAnalyticsDashboardsChartsChatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.chats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.chats.get>
    >['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.livechat.analytics.dashboards.charts.chats.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.chats.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsDashboardsChartsChatsQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsDashboardsChartsChatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.dashboards.charts.chats.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsDashboardsChartsChats<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.chats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.chats.get>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.chats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsChartsChatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.analytics.dashboards.charts.chats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsChartsChatsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsDashboardsChartsChats<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.chats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.chats.get>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.chats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsChartsChatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.analytics.dashboards.charts.chats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsChartsChatsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-agent']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/dashboards/charts/chats-per-agent', keyArgs] as const
}

export function getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-agent']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-agent']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-agent']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-agent']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.dashboards.charts[
        'chats-per-agent'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsDashboardsChartsChatsPerAgent<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-agent']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-agent']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-agent']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-agent']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsDashboardsChartsChatsPerAgent<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-agent']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-agent']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-agent']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-agent']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards.charts)['agents-status']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/dashboards/charts/agents-status', keyArgs] as const
}

export function getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['agents-status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['agents-status']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards.charts)['agents-status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards.charts)['agents-status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.dashboards.charts[
        'agents-status'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsDashboardsChartsAgentsStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['agents-status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['agents-status']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards.charts)['agents-status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards.charts)['agents-status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsDashboardsChartsAgentsStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['agents-status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['agents-status']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards.charts)['agents-status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards.charts)['agents-status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-department']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/livechat/analytics/dashboards/charts/chats-per-department',
    keyArgs,
  ] as const
}

export function getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-department']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-department']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-department']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-department']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.dashboards.charts[
        'chats-per-department'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartment<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-department']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-department']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-department']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-department']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartment<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-department']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-department']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-department']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards.charts)['chats-per-department']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsDashboardsChartsTimingsQueryKey(
  options: Parameters<typeof client.api.v1.livechat.analytics.dashboards.charts.timings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/dashboards/charts/timings', keyArgs] as const
}

export function getApiV1LivechatAnalyticsDashboardsChartsTimingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.timings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.timings.get>
    >['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.livechat.analytics.dashboards.charts.timings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.timings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsDashboardsChartsTimingsQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsDashboardsChartsTimingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.dashboards.charts.timings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsDashboardsChartsTimings<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.timings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.timings.get>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.timings.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsChartsTimingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.analytics.dashboards.charts.timings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsChartsTimingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsDashboardsChartsTimings<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.timings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.timings.get>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.api.v1.livechat.analytics.dashboards.charts.timings.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsChartsTimingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.analytics.dashboards.charts.timings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsChartsTimingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatLivechatAnalyticsDashboardsChartsDataQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.livechat.analytics.dashboards)['charts-data']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/livechat/analytics/dashboards/charts-data', keyArgs] as const
}

export function getApiV1LivechatLivechatAnalyticsDashboardsChartsDataQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.livechat.analytics.dashboards)['charts-data']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.livechat.analytics.dashboards)['charts-data']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.livechat.analytics.dashboards)['charts-data']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.livechat.analytics.dashboards)['charts-data']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatLivechatAnalyticsDashboardsChartsDataQueryKey>
  >({
    queryKey: getApiV1LivechatLivechatAnalyticsDashboardsChartsDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.livechat.analytics.dashboards[
        'charts-data'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatLivechatAnalyticsDashboardsChartsData<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.livechat.analytics.dashboards)['charts-data']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.livechat.analytics.dashboards)['charts-data']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.livechat.analytics.dashboards)['charts-data']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatLivechatAnalyticsDashboardsChartsDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.livechat.analytics.dashboards)['charts-data']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatLivechatAnalyticsDashboardsChartsDataQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatLivechatAnalyticsDashboardsChartsData<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.livechat.analytics.dashboards)['charts-data']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.livechat.analytics.dashboards)['charts-data']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.livechat.analytics.dashboards)['charts-data']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatLivechatAnalyticsDashboardsChartsDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.livechat.analytics.dashboards)['charts-data']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatLivechatAnalyticsDashboardsChartsDataQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatInquiriesListQueryKey(
  options: Parameters<(typeof client.api.v1.livechat)['inquiries.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/inquiries.list', keyArgs] as const
}

export function getApiV1LivechatInquiriesListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.livechat)['inquiries.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatInquiriesListQueryKey>
  >({
    queryKey: getApiV1LivechatInquiriesListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat['inquiries.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatInquiriesList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatInquiriesListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['inquiries.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1LivechatInquiriesListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatInquiriesList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatInquiriesListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['inquiries.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1LivechatInquiriesListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1LivechatInquiriesTakeMutationKey() {
  return ['api', '/api/v1/livechat/inquiries.take', 'POST'] as const
}

export function getPostApiV1LivechatInquiriesTakeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.take']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.take']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['inquiries.take']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['inquiries.take']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatInquiriesTakeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['inquiries.take'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatInquiriesTake<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.take']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.take']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['inquiries.take']['post']>[0]
          options: Parameters<(typeof client.api.v1.livechat)['inquiries.take']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatInquiriesTakeMutationOptions<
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

export function getApiV1LivechatInquiriesQueuedForUserQueryKey(
  options: Parameters<(typeof client.api.v1.livechat)['inquiries.queuedForUser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/inquiries.queuedForUser', keyArgs] as const
}

export function getApiV1LivechatInquiriesQueuedForUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.queuedForUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.queuedForUser']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.livechat)['inquiries.queuedForUser']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.queuedForUser']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatInquiriesQueuedForUserQueryKey>
  >({
    queryKey: getApiV1LivechatInquiriesQueuedForUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat['inquiries.queuedForUser'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatInquiriesQueuedForUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.queuedForUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.queuedForUser']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.queuedForUser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatInquiriesQueuedForUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['inquiries.queuedForUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatInquiriesQueuedForUserQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatInquiriesQueuedForUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.queuedForUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.queuedForUser']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.queuedForUser']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatInquiriesQueuedForUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['inquiries.queuedForUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatInquiriesQueuedForUserQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatInquiriesGetOneQueryKey(
  options: Parameters<(typeof client.api.v1.livechat)['inquiries.getOne']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/inquiries.getOne', keyArgs] as const
}

export function getApiV1LivechatInquiriesGetOneQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.getOne']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.getOne']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.livechat)['inquiries.getOne']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.getOne']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatInquiriesGetOneQueryKey>
  >({
    queryKey: getApiV1LivechatInquiriesGetOneQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat['inquiries.getOne'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatInquiriesGetOne<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.getOne']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.getOne']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.getOne']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatInquiriesGetOneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['inquiries.getOne']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatInquiriesGetOneQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatInquiriesGetOne<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.getOne']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.getOne']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.getOne']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatInquiriesGetOneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['inquiries.getOne']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatInquiriesGetOneQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1LivechatInquirySetSLAMutationKey() {
  return ['api', '/api/v1/livechat/inquiry.setSLA', 'PUT'] as const
}

export function getPutApiV1LivechatInquirySetSLAMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiry.setSLA']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiry.setSLA']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['inquiry.setSLA']['put']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['inquiry.setSLA']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1LivechatInquirySetSLAMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['inquiry.setSLA'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1LivechatInquirySetSLA<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiry.setSLA']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiry.setSLA']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['inquiry.setSLA']['put']>[0]
          options: Parameters<(typeof client.api.v1.livechat)['inquiry.setSLA']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1LivechatInquirySetSLAMutationOptions<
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

export function getPostApiV1LivechatInquiriesReturnAsInquiryMutationKey() {
  return ['api', '/api/v1/livechat/inquiries.returnAsInquiry', 'POST'] as const
}

export function getPostApiV1LivechatInquiriesReturnAsInquiryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat)['inquiries.returnAsInquiry']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.returnAsInquiry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['inquiries.returnAsInquiry']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['inquiries.returnAsInquiry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatInquiriesReturnAsInquiryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['inquiries.returnAsInquiry'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatInquiriesReturnAsInquiry<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat)['inquiries.returnAsInquiry']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['inquiries.returnAsInquiry']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['inquiries.returnAsInquiry']['post']>[0]
          options: Parameters<
            (typeof client.api.v1.livechat)['inquiries.returnAsInquiry']['post']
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
  const mutationDefaults = getPostApiV1LivechatInquiriesReturnAsInquiryMutationOptions<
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

export function getApiV1LivechatIntegrationsSettingsQueryKey() {
  return ['api', '/api/v1/livechat/integrations.settings'] as const
}

export function getApiV1LivechatIntegrationsSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['integrations.settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['integrations.settings']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.livechat)['integrations.settings']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['integrations.settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatIntegrationsSettingsQueryKey>
  >({
    queryKey: getApiV1LivechatIntegrationsSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat['integrations.settings'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatIntegrationsSettings<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['integrations.settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['integrations.settings']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['integrations.settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatIntegrationsSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['integrations.settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatIntegrationsSettingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatIntegrationsSettings<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['integrations.settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['integrations.settings']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['integrations.settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatIntegrationsSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['integrations.settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatIntegrationsSettingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatQueueQueryKey(
  options: Parameters<typeof client.api.v1.livechat.queue.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/queue', keyArgs] as const
}

export function getApiV1LivechatQueueQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.queue.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.queue.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.livechat.queue.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.queue.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatQueueQueryKey>
  >({
    queryKey: getApiV1LivechatQueueQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.queue.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatQueue<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.queue.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.queue.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.queue.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatQueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.queue.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1LivechatQueueQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatQueue<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.queue.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.queue.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.queue.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatQueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.queue.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1LivechatQueueQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1LivechatSmsIncomingServiceMutationKey() {
  return ['api', '/api/v1/livechat/sms-incoming/{service}', 'POST'] as const
}

export function getPostApiV1LivechatSmsIncomingServiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['sms-incoming']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1.livechat)['sms-incoming']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['sms-incoming']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.v1.livechat)['sms-incoming']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.api.v1.livechat)['sms-incoming']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatSmsIncomingServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['sms-incoming'](params).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatSmsIncomingService<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['sms-incoming']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1.livechat)['sms-incoming']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['sms-incoming']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api.v1.livechat)['sms-incoming']>['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1.livechat)['sms-incoming']>['post']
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
  const mutationDefaults = getPostApiV1LivechatSmsIncomingServiceMutationOptions<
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

export function getApiV1LivechatConfigRoutingQueryKey() {
  return ['api', '/api/v1/livechat/config/routing'] as const
}

export function getApiV1LivechatConfigRoutingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.config.routing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.config.routing.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.livechat.config.routing.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.config.routing.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatConfigRoutingQueryKey>
  >({
    queryKey: getApiV1LivechatConfigRoutingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.config.routing.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatConfigRouting<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.config.routing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.config.routing.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.config.routing.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatConfigRoutingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.config.routing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1LivechatConfigRoutingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatConfigRouting<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.config.routing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.config.routing.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.config.routing.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatConfigRoutingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.config.routing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1LivechatConfigRoutingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1LivechatTriggersQueryKey(
  options: Parameters<typeof client.api.v1.livechat.triggers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/triggers', keyArgs] as const
}

export function getApiV1LivechatTriggersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.triggers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.triggers.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.livechat.triggers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.triggers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatTriggersQueryKey>
  >({
    queryKey: getApiV1LivechatTriggersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.triggers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatTriggers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.triggers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.triggers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.triggers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatTriggersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.triggers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1LivechatTriggersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatTriggers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.triggers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.triggers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.triggers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatTriggersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.triggers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1LivechatTriggersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1LivechatTriggersMutationKey() {
  return ['api', '/api/v1/livechat/triggers', 'POST'] as const
}

export function getPostApiV1LivechatTriggersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.triggers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.triggers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.livechat.triggers.post>[0]
      options: Parameters<typeof client.api.v1.livechat.triggers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatTriggersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.triggers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatTriggers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.triggers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.triggers.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.livechat.triggers.post>[0]
          options: Parameters<typeof client.api.v1.livechat.triggers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatTriggersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1LivechatTriggersIdQueryKey(
  params: Parameters<typeof client.api.v1.livechat.triggers>[0],
) {
  return ['api', '/api/v1/livechat/triggers/{_id}', params] as const
}

export function getApiV1LivechatTriggersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.triggers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.triggers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.triggers>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.triggers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.triggers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatTriggersIdQueryKey>
  >({
    queryKey: getApiV1LivechatTriggersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat
        .triggers(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatTriggersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.triggers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.triggers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.triggers>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.triggers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatTriggersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.triggers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatTriggersIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatTriggersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.triggers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.triggers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.triggers>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.triggers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatTriggersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.triggers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatTriggersIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1LivechatTriggersIdMutationKey() {
  return ['api', '/api/v1/livechat/triggers/{_id}', 'DELETE'] as const
}

export function getDeleteApiV1LivechatTriggersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.triggers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.livechat.triggers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.triggers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.livechat.triggers>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.livechat.triggers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1LivechatTriggersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.triggers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1LivechatTriggersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.triggers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.livechat.triggers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.triggers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.livechat.triggers>['delete']>[0]
          options: Parameters<ReturnType<typeof client.api.v1.livechat.triggers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1LivechatTriggersIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1LivechatTriggersExternalServiceTestMutationKey() {
  return ['api', '/api/v1/livechat/triggers/external-service/test', 'POST'] as const
}

export function getPostApiV1LivechatTriggersExternalServiceTestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.triggers)['external-service']['test']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1.livechat.triggers)['external-service']['test']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.api.v1.livechat.triggers)['external-service']['test']['post']
      >[0]
      options: Parameters<
        (typeof client.api.v1.livechat.triggers)['external-service']['test']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatTriggersExternalServiceTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.triggers['external-service'].test.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatTriggersExternalServiceTest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.livechat.triggers)['external-service']['test']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1.livechat.triggers)['external-service']['test']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.api.v1.livechat.triggers)['external-service']['test']['post']
          >[0]
          options: Parameters<
            (typeof client.api.v1.livechat.triggers)['external-service']['test']['post']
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
  const mutationDefaults = getPostApiV1LivechatTriggersExternalServiceTestMutationOptions<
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

export function getApiV1LivechatMonitorsQueryKey(
  options: Parameters<typeof client.api.v1.livechat.monitors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/monitors', keyArgs] as const
}

export function getApiV1LivechatMonitorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.monitors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.monitors.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.livechat.monitors.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.monitors.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatMonitorsQueryKey>
  >({
    queryKey: getApiV1LivechatMonitorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.monitors.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatMonitors<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.monitors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.monitors.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.monitors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatMonitorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.monitors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1LivechatMonitorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatMonitors<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.monitors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.monitors.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.monitors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatMonitorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.monitors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1LivechatMonitorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1LivechatMonitorsUsernameQueryKey(
  params: Parameters<typeof client.api.v1.livechat.monitors>[0],
) {
  return ['api', '/api/v1/livechat/monitors/{username}', params] as const
}

export function getApiV1LivechatMonitorsUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.monitors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.monitors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.monitors>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.monitors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.monitors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatMonitorsUsernameQueryKey>
  >({
    queryKey: getApiV1LivechatMonitorsUsernameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat
        .monitors(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatMonitorsUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.monitors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.monitors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.monitors>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.monitors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatMonitorsUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.monitors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatMonitorsUsernameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatMonitorsUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.monitors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.monitors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.monitors>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.monitors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatMonitorsUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.monitors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatMonitorsUsernameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1LivechatMonitorsDeleteMutationKey() {
  return ['api', '/api/v1/livechat/monitors.delete', 'POST'] as const
}

export function getPostApiV1LivechatMonitorsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['monitors.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['monitors.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['monitors.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['monitors.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatMonitorsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['monitors.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatMonitorsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['monitors.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['monitors.delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['monitors.delete']['post']>[0]
          options: Parameters<(typeof client.api.v1.livechat)['monitors.delete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatMonitorsDeleteMutationOptions<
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

export function getPostApiV1LivechatMonitorsCreateMutationKey() {
  return ['api', '/api/v1/livechat/monitors.create', 'POST'] as const
}

export function getPostApiV1LivechatMonitorsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['monitors.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['monitors.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['monitors.create']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['monitors.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatMonitorsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['monitors.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatMonitorsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['monitors.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['monitors.create']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['monitors.create']['post']>[0]
          options: Parameters<(typeof client.api.v1.livechat)['monitors.create']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatMonitorsCreateMutationOptions<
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

export function getApiV1LivechatPrioritiesQueryKey(
  options: Parameters<typeof client.api.v1.livechat.priorities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/priorities', keyArgs] as const
}

export function getApiV1LivechatPrioritiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.priorities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.priorities.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.livechat.priorities.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.priorities.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatPrioritiesQueryKey>
  >({
    queryKey: getApiV1LivechatPrioritiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.priorities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatPriorities<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.priorities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.priorities.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.priorities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatPrioritiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.priorities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1LivechatPrioritiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatPriorities<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.priorities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.livechat.priorities.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.priorities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatPrioritiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.priorities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1LivechatPrioritiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1LivechatPrioritiesPriorityIdQueryKey(
  params: Parameters<typeof client.api.v1.livechat.priorities>[0],
) {
  return ['api', '/api/v1/livechat/priorities/{priorityId}', params] as const
}

export function getApiV1LivechatPrioritiesPriorityIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.priorities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.priorities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.priorities>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.priorities>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.priorities>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatPrioritiesPriorityIdQueryKey>
  >({
    queryKey: getApiV1LivechatPrioritiesPriorityIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat
        .priorities(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatPrioritiesPriorityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.priorities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.priorities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.priorities>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.priorities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatPrioritiesPriorityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.priorities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatPrioritiesPriorityIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatPrioritiesPriorityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.priorities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.priorities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.priorities>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.priorities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatPrioritiesPriorityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.priorities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatPrioritiesPriorityIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1LivechatPrioritiesPriorityIdMutationKey() {
  return ['api', '/api/v1/livechat/priorities/{priorityId}', 'PUT'] as const
}

export function getPutApiV1LivechatPrioritiesPriorityIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.priorities>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.livechat.priorities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.priorities>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.livechat.priorities>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.livechat.priorities>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1LivechatPrioritiesPriorityIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.priorities(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1LivechatPrioritiesPriorityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.priorities>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.livechat.priorities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.priorities>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.livechat.priorities>['put']>[0]
          options: Parameters<ReturnType<typeof client.api.v1.livechat.priorities>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1LivechatPrioritiesPriorityIdMutationOptions<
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

export function getApiV1LivechatPrioritiesResetQueryKey() {
  return ['api', '/api/v1/livechat/priorities.reset'] as const
}

export function getApiV1LivechatPrioritiesResetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['priorities.reset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['priorities.reset']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.livechat)['priorities.reset']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['priorities.reset']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatPrioritiesResetQueryKey>
  >({
    queryKey: getApiV1LivechatPrioritiesResetQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat['priorities.reset'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatPrioritiesReset<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['priorities.reset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['priorities.reset']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['priorities.reset']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatPrioritiesResetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['priorities.reset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatPrioritiesResetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatPrioritiesReset<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['priorities.reset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['priorities.reset']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['priorities.reset']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatPrioritiesResetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['priorities.reset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatPrioritiesResetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1LivechatPrioritiesResetMutationKey() {
  return ['api', '/api/v1/livechat/priorities.reset', 'POST'] as const
}

export function getPostApiV1LivechatPrioritiesResetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['priorities.reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['priorities.reset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1.livechat)['priorities.reset']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['priorities.reset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatPrioritiesResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['priorities.reset'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatPrioritiesReset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['priorities.reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['priorities.reset']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.v1.livechat)['priorities.reset']['post']>[0]
          options: Parameters<(typeof client.api.v1.livechat)['priorities.reset']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatPrioritiesResetMutationOptions<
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

export function getApiV1LivechatTagsQueryKey(
  options: Parameters<typeof client.api.v1.livechat.tags.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/tags', keyArgs] as const
}

export function getApiV1LivechatTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.tags.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.tags.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.livechat.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatTagsQueryKey>
  >({
    queryKey: getApiV1LivechatTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.tags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatTags<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.tags.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.tags.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.tags.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1LivechatTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatTags<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.tags.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.tags.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.tags.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1LivechatTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1LivechatTagsTagIdQueryKey(
  params: Parameters<typeof client.api.v1.livechat.tags>[0],
) {
  return ['api', '/api/v1/livechat/tags/{tagId}', params] as const
}

export function getApiV1LivechatTagsTagIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.tags>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.tags>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.tags>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatTagsTagIdQueryKey>
  >({
    queryKey: getApiV1LivechatTagsTagIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat
        .tags(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatTagsTagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.tags>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatTagsTagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatTagsTagIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatTagsTagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.tags>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatTagsTagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatTagsTagIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1LivechatTagsDeleteMutationKey() {
  return ['api', '/api/v1/livechat/tags.delete', 'POST'] as const
}

export function getPostApiV1LivechatTagsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['tags.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['tags.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['tags.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['tags.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatTagsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['tags.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatTagsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['tags.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['tags.delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['tags.delete']['post']>[0]
          options: Parameters<(typeof client.api.v1.livechat)['tags.delete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatTagsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1LivechatTagsSaveMutationKey() {
  return ['api', '/api/v1/livechat/tags.save', 'POST'] as const
}

export function getPostApiV1LivechatTagsSaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['tags.save']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['tags.save']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['tags.save']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['tags.save']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatTagsSaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['tags.save'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatTagsSave<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['tags.save']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['tags.save']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['tags.save']['post']>[0]
          options: Parameters<(typeof client.api.v1.livechat)['tags.save']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatTagsSaveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1LivechatUnitsQueryKey(
  options: Parameters<typeof client.api.v1.livechat.units.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/units', keyArgs] as const
}

export function getApiV1LivechatUnitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.units.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.units.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.livechat.units.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.units.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatUnitsQueryKey>
  >({
    queryKey: getApiV1LivechatUnitsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.units.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatUnits<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.units.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.units.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.units.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatUnitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.units.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1LivechatUnitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatUnits<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.units.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.units.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.units.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatUnitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.units.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1LivechatUnitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1LivechatUnitsMutationKey() {
  return ['api', '/api/v1/livechat/units', 'POST'] as const
}

export function getPostApiV1LivechatUnitsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.units.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.units.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.livechat.units.post>[0]
      options: Parameters<typeof client.api.v1.livechat.units.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatUnitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.units.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatUnits<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.units.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.units.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.livechat.units.post>[0]
          options: Parameters<typeof client.api.v1.livechat.units.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatUnitsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1LivechatUnitsIdQueryKey(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
) {
  return ['api', '/api/v1/livechat/units/{id}', params] as const
}

export function getApiV1LivechatUnitsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatUnitsIdQueryKey>
  >({
    queryKey: getApiV1LivechatUnitsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat
        .units(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatUnitsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatUnitsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatUnitsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatUnitsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatUnitsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatUnitsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1LivechatUnitsIdMutationKey() {
  return ['api', '/api/v1/livechat/units/{id}', 'POST'] as const
}

export function getPostApiV1LivechatUnitsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.livechat.units>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.livechat.units>['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatUnitsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.units(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatUnitsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.livechat.units>['post']>[0]
          options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatUnitsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1LivechatUnitsIdMutationKey() {
  return ['api', '/api/v1/livechat/units/{id}', 'DELETE'] as const
}

export function getDeleteApiV1LivechatUnitsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.livechat.units>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.livechat.units>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1LivechatUnitsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.units(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1LivechatUnitsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.livechat.units>['delete']>[0]
          options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1LivechatUnitsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1LivechatUnitsUnitIdMonitorsQueryKey(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
) {
  return ['api', '/api/v1/livechat/units/{unitId}/monitors', params] as const
}

export function getApiV1LivechatUnitsUnitIdMonitorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['monitors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.units>['monitors']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['monitors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['monitors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatUnitsUnitIdMonitorsQueryKey>
  >({
    queryKey: getApiV1LivechatUnitsUnitIdMonitorsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat
        .units(params)
        .monitors.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatUnitsUnitIdMonitors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['monitors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.units>['monitors']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['monitors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatUnitsUnitIdMonitorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['monitors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatUnitsUnitIdMonitorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatUnitsUnitIdMonitors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['monitors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.units>['monitors']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['monitors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatUnitsUnitIdMonitorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['monitors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatUnitsUnitIdMonitorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatUnitsUnitIdDepartmentsAvailableQueryKey(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.livechat.units>['departments']['available']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/units/{unitId}/departments/available', params, keyArgs] as const
}

export function getApiV1LivechatUnitsUnitIdDepartmentsAvailableQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['available']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['available']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.livechat.units>['departments']['available']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.livechat.units>['departments']['available']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatUnitsUnitIdDepartmentsAvailableQueryKey>
  >({
    queryKey: getApiV1LivechatUnitsUnitIdDepartmentsAvailableQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat
        .units(params)
        .departments.available.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatUnitsUnitIdDepartmentsAvailable<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['available']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['available']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.livechat.units>['departments']['available']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatUnitsUnitIdDepartmentsAvailableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.livechat.units>['departments']['available']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatUnitsUnitIdDepartmentsAvailableQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatUnitsUnitIdDepartmentsAvailable<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['available']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['available']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.livechat.units>['departments']['available']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatUnitsUnitIdDepartmentsAvailableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.livechat.units>['departments']['available']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatUnitsUnitIdDepartmentsAvailableQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatUnitsUnitIdDepartmentsQueryKey(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['departments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/units/{unitId}/departments', params, keyArgs] as const
}

export function getApiV1LivechatUnitsUnitIdDepartmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['departments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatUnitsUnitIdDepartmentsQueryKey>
  >({
    queryKey: getApiV1LivechatUnitsUnitIdDepartmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat
        .units(params)
        .departments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatUnitsUnitIdDepartments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatUnitsUnitIdDepartmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['departments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatUnitsUnitIdDepartmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatUnitsUnitIdDepartments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.units>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.livechat.units>['departments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatUnitsUnitIdDepartmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.units>['departments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatUnitsUnitIdDepartmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsDashboardsConversationsByStatusQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-status']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/dashboards/conversations-by-status', keyArgs] as const
}

export function getApiV1LivechatAnalyticsDashboardsConversationsByStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-status']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsDashboardsConversationsByStatusQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsDashboardsConversationsByStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.dashboards[
        'conversations-by-status'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsDashboardsConversationsByStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-status']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsConversationsByStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsConversationsByStatusQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsDashboardsConversationsByStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-status']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsConversationsByStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsConversationsByStatusQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-department']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/livechat/analytics/dashboards/conversations-by-department',
    keyArgs,
  ] as const
}

export function getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-department']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-department']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-department']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-department']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.dashboards[
        'conversations-by-department'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsDashboardsConversationsByDepartment<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-department']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-department']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-department']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-department']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsDashboardsConversationsByDepartment<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-department']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-department']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-department']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-department']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsDashboardsConversationsByTagsQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-tags']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/dashboards/conversations-by-tags', keyArgs] as const
}

export function getApiV1LivechatAnalyticsDashboardsConversationsByTagsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-tags']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-tags']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-tags']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-tags']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsDashboardsConversationsByTagsQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsDashboardsConversationsByTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.dashboards[
        'conversations-by-tags'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsDashboardsConversationsByTags<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-tags']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-tags']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-tags']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsConversationsByTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-tags']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsConversationsByTagsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsDashboardsConversationsByTags<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-tags']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-tags']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-tags']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsConversationsByTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-tags']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsConversationsByTagsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsDashboardsConversationsByAgentQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-agent']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/dashboards/conversations-by-agent', keyArgs] as const
}

export function getApiV1LivechatAnalyticsDashboardsConversationsByAgentQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-agent']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-agent']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-agent']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-agent']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsDashboardsConversationsByAgentQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsDashboardsConversationsByAgentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.dashboards[
        'conversations-by-agent'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsDashboardsConversationsByAgent<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-agent']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-agent']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-agent']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsConversationsByAgentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-agent']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsConversationsByAgentQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsDashboardsConversationsByAgent<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-agent']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-agent']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-agent']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsConversationsByAgentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-agent']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsConversationsByAgentQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatAnalyticsDashboardsConversationsBySourceQueryKey(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-source']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/analytics/dashboards/conversations-by-source', keyArgs] as const
}

export function getApiV1LivechatAnalyticsDashboardsConversationsBySourceQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-source']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-source']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-source']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-source']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatAnalyticsDashboardsConversationsBySourceQueryKey>
  >({
    queryKey: getApiV1LivechatAnalyticsDashboardsConversationsBySourceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.analytics.dashboards[
        'conversations-by-source'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatAnalyticsDashboardsConversationsBySource<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-source']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-source']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-source']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsConversationsBySourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-source']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsConversationsBySourceQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatAnalyticsDashboardsConversationsBySource<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-source']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-source']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-source']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatAnalyticsDashboardsConversationsBySourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.livechat.analytics.dashboards)['conversations-by-source']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatAnalyticsDashboardsConversationsBySourceQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatSlaQueryKey(
  options: Parameters<typeof client.api.v1.livechat.sla.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/sla', keyArgs] as const
}

export function getApiV1LivechatSlaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.sla.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.sla.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.livechat.sla.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.sla.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatSlaQueryKey>
  >({
    queryKey: getApiV1LivechatSlaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat.sla.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatSla<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.sla.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.sla.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.sla.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatSlaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.sla.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1LivechatSlaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatSla<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.livechat.sla.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.sla.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.sla.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatSlaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.livechat.sla.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1LivechatSlaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1LivechatSlaMutationKey() {
  return ['api', '/api/v1/livechat/sla', 'POST'] as const
}

export function getPostApiV1LivechatSlaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.sla.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.livechat.sla.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.livechat.sla.post>[0]
      options: Parameters<typeof client.api.v1.livechat.sla.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatSlaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.sla.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatSla<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.sla.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.sla.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.livechat.sla.post>[0]
          options: Parameters<typeof client.api.v1.livechat.sla.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatSlaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1LivechatSlaSlaIdQueryKey(
  params: Parameters<typeof client.api.v1.livechat.sla>[0],
) {
  return ['api', '/api/v1/livechat/sla/{slaId}', params] as const
}

export function getApiV1LivechatSlaSlaIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.sla>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatSlaSlaIdQueryKey>
  >({
    queryKey: getApiV1LivechatSlaSlaIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat
        .sla(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatSlaSlaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.sla>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatSlaSlaIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatSlaSlaIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatSlaSlaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.sla>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatSlaSlaIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatSlaSlaIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1LivechatSlaSlaIdMutationKey() {
  return ['api', '/api/v1/livechat/sla/{slaId}', 'PUT'] as const
}

export function getPutApiV1LivechatSlaSlaIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.livechat.sla>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1LivechatSlaSlaIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.sla(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1LivechatSlaSlaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.livechat.sla>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['put']>[0]
          options: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1LivechatSlaSlaIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1LivechatSlaSlaIdMutationKey() {
  return ['api', '/api/v1/livechat/sla/{slaId}', 'DELETE'] as const
}

export function getDeleteApiV1LivechatSlaSlaIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.livechat.sla>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1LivechatSlaSlaIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.sla(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1LivechatSlaSlaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.livechat.sla>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.sla>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['delete']>[0]
          options: Parameters<ReturnType<typeof client.api.v1.livechat.sla>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1LivechatSlaSlaIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1LivechatVisitorMutationKey() {
  return ['api', '/api/v1/livechat/visitor', 'POST'] as const
}

export function getPostApiV1LivechatVisitorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.visitor.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.visitor.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.livechat.visitor.post>[0]
      options?: Parameters<typeof client.api.v1.livechat.visitor.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatVisitorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.visitor.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatVisitor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.visitor.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.visitor.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.livechat.visitor.post>[0]
          options?: Parameters<typeof client.api.v1.livechat.visitor.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatVisitorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1LivechatVisitorTokenQueryKey(
  params: Parameters<typeof client.api.v1.livechat.visitor>[0],
) {
  return ['api', '/api/v1/livechat/visitor/{token}', params] as const
}

export function getApiV1LivechatVisitorTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.visitor>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.livechat.visitor>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatVisitorTokenQueryKey>
  >({
    queryKey: getApiV1LivechatVisitorTokenQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat
        .visitor(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatVisitorToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.visitor>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatVisitorTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.livechat.visitor>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1LivechatVisitorTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatVisitorToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.visitor>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatVisitorTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.livechat.visitor>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1LivechatVisitorTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1LivechatVisitorTokenMutationKey() {
  return ['api', '/api/v1/livechat/visitor/{token}', 'DELETE'] as const
}

export function getDeleteApiV1LivechatVisitorTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.livechat.visitor>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.livechat.visitor>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.livechat.visitor>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1LivechatVisitorTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.visitor(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1LivechatVisitorToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.livechat.visitor>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.livechat.visitor>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.livechat.visitor>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1LivechatVisitorTokenMutationOptions<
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

export function getApiV1LivechatVisitorsInfoQueryKey(
  options: Parameters<(typeof client.api.v1.livechat)['visitors.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/visitors.info', keyArgs] as const
}

export function getApiV1LivechatVisitorsInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.info']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.livechat)['visitors.info']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatVisitorsInfoQueryKey>
  >({
    queryKey: getApiV1LivechatVisitorsInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat['visitors.info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatVisitorsInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.info']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatVisitorsInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['visitors.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1LivechatVisitorsInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatVisitorsInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.info']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatVisitorsInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['visitors.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1LivechatVisitorsInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1LivechatVisitorTokenRoomQueryKey(
  params: Parameters<typeof client.api.v1.livechat.visitor>[0],
) {
  return ['api', '/api/v1/livechat/visitor/{token}/room', params] as const
}

export function getApiV1LivechatVisitorTokenRoomQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['room']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['room']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.visitor>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.visitor>['room']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['room']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatVisitorTokenRoomQueryKey>
  >({
    queryKey: getApiV1LivechatVisitorTokenRoomQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat
        .visitor(params)
        .room.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatVisitorTokenRoom<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['room']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['room']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.visitor>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['room']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatVisitorTokenRoomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.visitor>['room']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatVisitorTokenRoomQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatVisitorTokenRoom<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['room']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['room']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.visitor>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.visitor>['room']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatVisitorTokenRoomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.visitor>['room']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatVisitorTokenRoomQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatVisitorsSearchQueryKey(
  options: Parameters<(typeof client.api.v1.livechat)['visitors.search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/visitors.search', keyArgs] as const
}

export function getApiV1LivechatVisitorsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.search']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.livechat)['visitors.search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatVisitorsSearchQueryKey>
  >({
    queryKey: getApiV1LivechatVisitorsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat['visitors.search'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatVisitorsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.search']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatVisitorsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['visitors.search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatVisitorsSearchQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatVisitorsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.search']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatVisitorsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['visitors.search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatVisitorsSearchQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatVisitorsPagesVisitedRoomIdQueryKey(
  params: Parameters<(typeof client.api.v1.livechat)['visitors.pagesVisited']>[0],
) {
  return ['api', '/api/v1/livechat/visitors.pagesVisited/{roomId}', params] as const
}

export function getApiV1LivechatVisitorsPagesVisitedRoomIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['visitors.pagesVisited']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['visitors.pagesVisited']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['visitors.pagesVisited']>[0],
  options: Parameters<
    ReturnType<(typeof client.api.v1.livechat)['visitors.pagesVisited']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1.livechat)['visitors.pagesVisited']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatVisitorsPagesVisitedRoomIdQueryKey>
  >({
    queryKey: getApiV1LivechatVisitorsPagesVisitedRoomIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat['visitors.pagesVisited'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatVisitorsPagesVisitedRoomId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['visitors.pagesVisited']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['visitors.pagesVisited']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['visitors.pagesVisited']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1.livechat)['visitors.pagesVisited']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatVisitorsPagesVisitedRoomIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api.v1.livechat)['visitors.pagesVisited']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatVisitorsPagesVisitedRoomIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatVisitorsPagesVisitedRoomId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['visitors.pagesVisited']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['visitors.pagesVisited']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['visitors.pagesVisited']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1.livechat)['visitors.pagesVisited']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatVisitorsPagesVisitedRoomIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api.v1.livechat)['visitors.pagesVisited']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatVisitorsPagesVisitedRoomIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdQueryKey(
  params: Parameters<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/livechat/visitors.chatHistory/room/{roomId}/visitor/{visitorId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdQueryKey>
  >({
    queryKey: getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat['visitors.chatHistory']
        .room(params)
        .visitor(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
  >[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.api.v1.livechat)['visitors.chatHistory']['room']
                >['visitor']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
  >[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.api.v1.livechat)['visitors.chatHistory']['room']
                >['visitor']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.v1.livechat)['visitors.chatHistory']['room']>['visitor']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdQueryKey(
  params: Parameters<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/livechat/visitors.searchChats/room/{roomId}/visitor/{visitorId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdQueryKey>
  >({
    queryKey: getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat['visitors.searchChats']
        .room(params)
        .visitor(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
  >[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.api.v1.livechat)['visitors.searchChats']['room']
                >['visitor']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
  >[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.api.v1.livechat)['visitors.searchChats']['room']
                >['visitor']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.v1.livechat)['visitors.searchChats']['room']>['visitor']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LivechatVisitorsAutocompleteQueryKey(
  options: Parameters<(typeof client.api.v1.livechat)['visitors.autocomplete']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/visitors.autocomplete', keyArgs] as const
}

export function getApiV1LivechatVisitorsAutocompleteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.autocomplete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.autocomplete']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.livechat)['visitors.autocomplete']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.autocomplete']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatVisitorsAutocompleteQueryKey>
  >({
    queryKey: getApiV1LivechatVisitorsAutocompleteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat['visitors.autocomplete'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatVisitorsAutocomplete<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.autocomplete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.autocomplete']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.autocomplete']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatVisitorsAutocompleteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['visitors.autocomplete']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatVisitorsAutocompleteQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatVisitorsAutocomplete<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.autocomplete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.autocomplete']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['visitors.autocomplete']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatVisitorsAutocompleteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.livechat)['visitors.autocomplete']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatVisitorsAutocompleteQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1LivechatVisitorStatusMutationKey() {
  return ['api', '/api/v1/livechat/visitor.status', 'POST'] as const
}

export function getPostApiV1LivechatVisitorStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitor.status']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['visitor.status']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['visitor.status']['post']>[0]
      options?: Parameters<(typeof client.api.v1.livechat)['visitor.status']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatVisitorStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['visitor.status'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatVisitorStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['visitor.status']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['visitor.status']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['visitor.status']['post']>[0]
          options?: Parameters<(typeof client.api.v1.livechat)['visitor.status']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatVisitorStatusMutationOptions<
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

export function getApiV1CannedResponsesQueryKey(
  options: Parameters<(typeof client.api.v1)['canned-responses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/canned-responses', keyArgs] as const
}

export function getApiV1CannedResponsesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['canned-responses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['canned-responses']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['canned-responses']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['canned-responses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CannedResponsesQueryKey>
  >({
    queryKey: getApiV1CannedResponsesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['canned-responses'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CannedResponses<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['canned-responses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['canned-responses']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['canned-responses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CannedResponsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['canned-responses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1CannedResponsesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1CannedResponses<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['canned-responses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['canned-responses']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['canned-responses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CannedResponsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['canned-responses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1CannedResponsesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1CannedResponsesMutationKey() {
  return ['api', '/api/v1/canned-responses', 'POST'] as const
}

export function getPostApiV1CannedResponsesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['canned-responses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['canned-responses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['canned-responses']['post']>[0]
      options: Parameters<(typeof client.api.v1)['canned-responses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CannedResponsesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['canned-responses'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CannedResponses<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['canned-responses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['canned-responses']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['canned-responses']['post']>[0]
          options: Parameters<(typeof client.api.v1)['canned-responses']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1CannedResponsesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CannedResponsesGetQueryKey() {
  return ['api', '/api/v1/canned-responses.get'] as const
}

export function getApiV1CannedResponsesGetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['canned-responses.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['canned-responses.get']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['canned-responses.get']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['canned-responses.get']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CannedResponsesGetQueryKey>
  >({
    queryKey: getApiV1CannedResponsesGetQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['canned-responses.get'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CannedResponsesGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['canned-responses.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['canned-responses.get']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['canned-responses.get']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CannedResponsesGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['canned-responses.get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1CannedResponsesGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1CannedResponsesGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['canned-responses.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['canned-responses.get']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['canned-responses.get']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CannedResponsesGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['canned-responses.get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1CannedResponsesGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1CannedResponsesIdQueryKey(
  params: Parameters<(typeof client.api.v1)['canned-responses']>[0],
) {
  return ['api', '/api/v1/canned-responses/{_id}', params] as const
}

export function getApiV1CannedResponsesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['canned-responses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['canned-responses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['canned-responses']>[0],
  options: Parameters<ReturnType<(typeof client.api.v1)['canned-responses']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['canned-responses']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CannedResponsesIdQueryKey>
  >({
    queryKey: getApiV1CannedResponsesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['canned-responses'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CannedResponsesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['canned-responses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['canned-responses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['canned-responses']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['canned-responses']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CannedResponsesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api.v1)['canned-responses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1CannedResponsesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CannedResponsesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['canned-responses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['canned-responses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['canned-responses']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['canned-responses']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CannedResponsesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api.v1)['canned-responses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1CannedResponsesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1CannedResponsesIdMutationKey() {
  return ['api', '/api/v1/canned-responses/{_id}', 'DELETE'] as const
}

export function getDeleteApiV1CannedResponsesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['canned-responses']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['canned-responses']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['canned-responses']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.v1)['canned-responses']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.api.v1)['canned-responses']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1CannedResponsesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['canned-responses'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1CannedResponsesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['canned-responses']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['canned-responses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['canned-responses']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api.v1)['canned-responses']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client.api.v1)['canned-responses']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1CannedResponsesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1LivechatMessageMutationKey() {
  return ['api', '/api/v1/livechat/message', 'POST'] as const
}

export function getPostApiV1LivechatMessageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.message.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.message.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.livechat.message.post>[0]
      options?: Parameters<typeof client.api.v1.livechat.message.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.message.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.message.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.message.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.livechat.message.post>[0]
          options?: Parameters<typeof client.api.v1.livechat.message.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatMessageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1LivechatMessagesMutationKey() {
  return ['api', '/api/v1/livechat/messages', 'POST'] as const
}

export function getPostApiV1LivechatMessagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.livechat.messages.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.livechat.messages.post>[0]
      options: Parameters<typeof client.api.v1.livechat.messages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.livechat.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.livechat.messages.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.livechat.messages.post>[0]
          options: Parameters<typeof client.api.v1.livechat.messages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatMessagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1LivechatMessageIdQueryKey(
  params: Parameters<typeof client.api.v1.livechat.message>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.message>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/message/{_id}', params, keyArgs] as const
}

export function getApiV1LivechatMessageIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.message>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat.message>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatMessageIdQueryKey>
  >({
    queryKey: getApiV1LivechatMessageIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat
        .message(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.message>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatMessageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.message>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatMessageIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat.message>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatMessageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat.message>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatMessageIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1LivechatMessageIdMutationKey() {
  return ['api', '/api/v1/livechat/message/{_id}', 'PUT'] as const
}

export function getPutApiV1LivechatMessageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.livechat.message>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.livechat.message>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.livechat.message>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1LivechatMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.message(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1LivechatMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.livechat.message>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.livechat.message>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.livechat.message>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1LivechatMessageIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1LivechatMessageIdMutationKey() {
  return ['api', '/api/v1/livechat/message/{_id}', 'DELETE'] as const
}

export function getDeleteApiV1LivechatMessageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.livechat.message>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.livechat.message>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.livechat.message>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1LivechatMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat.message(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1LivechatMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.livechat.message>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat.message>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.livechat.message>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.livechat.message>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1LivechatMessageIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1LivechatMessagesHistoryRidQueryKey(
  params: Parameters<(typeof client.api.v1.livechat)['messages.history']>[0],
  options: Parameters<ReturnType<(typeof client.api.v1.livechat)['messages.history']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/messages.history/{rid}', params, keyArgs] as const
}

export function getApiV1LivechatMessagesHistoryRidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['messages.history']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['messages.history']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['messages.history']>[0],
  options: Parameters<ReturnType<(typeof client.api.v1.livechat)['messages.history']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['messages.history']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatMessagesHistoryRidQueryKey>
  >({
    queryKey: getApiV1LivechatMessagesHistoryRidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.livechat['messages.history'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatMessagesHistoryRid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['messages.history']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['messages.history']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['messages.history']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1.livechat)['messages.history']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatMessagesHistoryRidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api.v1.livechat)['messages.history']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatMessagesHistoryRidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatMessagesHistoryRid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1.livechat)['messages.history']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.livechat)['messages.history']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.livechat)['messages.history']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1.livechat)['messages.history']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatMessagesHistoryRidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api.v1.livechat)['messages.history']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatMessagesHistoryRidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1LivechatOfflineMessageMutationKey() {
  return ['api', '/api/v1/livechat/offline.message', 'POST'] as const
}

export function getPostApiV1LivechatOfflineMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['offline.message']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['offline.message']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.livechat)['offline.message']['post']>[0]
      options?: Parameters<(typeof client.api.v1.livechat)['offline.message']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatOfflineMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['offline.message'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatOfflineMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['offline.message']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['offline.message']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.livechat)['offline.message']['post']>[0]
          options?: Parameters<(typeof client.api.v1.livechat)['offline.message']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatOfflineMessageMutationOptions<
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

export function getApiV1LivechatRidMessagesQueryKey(
  params: Parameters<typeof client.api.v1.livechat>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/livechat/{rid}/messages', params, keyArgs] as const
}

export function getApiV1LivechatRidMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat>[0],
  options: Parameters<ReturnType<typeof client.api.v1.livechat>['messages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat>['messages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LivechatRidMessagesQueryKey>
  >({
    queryKey: getApiV1LivechatRidMessagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .livechat(params)
        .messages.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LivechatRidMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat>['messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatRidMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1LivechatRidMessagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LivechatRidMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.livechat>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.livechat>['messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LivechatRidMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.livechat>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1LivechatRidMessagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1OmnichannelIntegrationsMutationKey() {
  return ['api', '/api/v1/omnichannel/integrations', 'POST'] as const
}

export function getPostApiV1OmnichannelIntegrationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.omnichannel.integrations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.omnichannel.integrations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.omnichannel.integrations.post>[0]
      options: Parameters<typeof client.api.v1.omnichannel.integrations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1OmnichannelIntegrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.omnichannel.integrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1OmnichannelIntegrations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.omnichannel.integrations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.omnichannel.integrations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.omnichannel.integrations.post>[0]
          options: Parameters<typeof client.api.v1.omnichannel.integrations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1OmnichannelIntegrationsMutationOptions<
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

export function getPostApiV1LivechatWebhookTestMutationKey() {
  return ['api', '/api/v1/livechat/webhook.test', 'POST'] as const
}

export function getPostApiV1LivechatWebhookTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['webhook.test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.livechat)['webhook.test']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1.livechat)['webhook.test']['post']>[0]
      options: Parameters<(typeof client.api.v1.livechat)['webhook.test']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivechatWebhookTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.livechat['webhook.test'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivechatWebhookTest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.livechat)['webhook.test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.livechat)['webhook.test']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.v1.livechat)['webhook.test']['post']>[0]
          options: Parameters<(typeof client.api.v1.livechat)['webhook.test']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LivechatWebhookTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
