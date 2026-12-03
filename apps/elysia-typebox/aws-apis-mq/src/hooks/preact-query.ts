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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1BrokersQueryKey(options?: Parameters<typeof client.v1.brokers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/brokers', keyArgs] as const
}

export function getV1BrokersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.brokers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.brokers.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.brokers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.brokers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1BrokersQueryKey>
  >({
    queryKey: getV1BrokersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.brokers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Brokers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.brokers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.brokers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.brokers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BrokersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.brokers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BrokersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Brokers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.brokers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.brokers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.brokers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BrokersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.brokers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BrokersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1BrokersMutationKey() {
  return ['v1', '/v1/brokers', 'POST'] as const
}

export function getPostV1BrokersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.brokers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.brokers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.brokers.post>[0]
      options?: Parameters<typeof client.v1.brokers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BrokersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.brokers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Brokers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.brokers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.brokers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.brokers.post>[0]
          options?: Parameters<typeof client.v1.brokers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BrokersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ConfigurationsQueryKey(
  options?: Parameters<typeof client.v1.configurations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/configurations', keyArgs] as const
}

export function getV1ConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.configurations.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.configurations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.configurations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConfigurationsQueryKey>
  >({
    queryKey: getV1ConfigurationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.configurations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Configurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.configurations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.configurations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.configurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ConfigurationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Configurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.configurations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.configurations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.configurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ConfigurationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ConfigurationsMutationKey() {
  return ['v1', '/v1/configurations', 'POST'] as const
}

export function getPostV1ConfigurationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.configurations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.configurations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.configurations.post>[0]
      options?: Parameters<typeof client.v1.configurations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.configurations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Configurations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.configurations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.configurations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.configurations.post>[0]
          options?: Parameters<typeof client.v1.configurations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ConfigurationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TagsResourceArnQueryKey(params: Parameters<typeof client.v1.tags>[0]) {
  return ['v1', '/v1/tags/{resource-arn}', params] as const
}

export function getV1TagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1TagsResourceArnQueryKey>
  >({
    queryKey: getV1TagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1TagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1TagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1TagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1TagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1TagsResourceArnMutationKey() {
  return ['v1', '/v1/tags/{resource-arn}', 'POST'] as const
}

export function getPostV1TagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1TagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BrokersBrokerIdUsersUsernameQueryKey(
  params: Parameters<typeof client.v1.brokers>[0],
  params2: Parameters<ReturnType<typeof client.v1.brokers>['users']>[0],
) {
  return ['v1', '/v1/brokers/{broker-id}/users/{username}', params, params2] as const
}

export function getV1BrokersBrokerIdUsersUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.brokers>[0],
  params2: Parameters<ReturnType<typeof client.v1.brokers>['users']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BrokersBrokerIdUsersUsernameQueryKey>
  >({
    queryKey: getV1BrokersBrokerIdUsersUsernameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .brokers(params)
        .users(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BrokersBrokerIdUsersUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.brokers>[0],
  params2: Parameters<ReturnType<typeof client.v1.brokers>['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BrokersBrokerIdUsersUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BrokersBrokerIdUsersUsernameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BrokersBrokerIdUsersUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.brokers>[0],
  params2: Parameters<ReturnType<typeof client.v1.brokers>['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BrokersBrokerIdUsersUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BrokersBrokerIdUsersUsernameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1BrokersBrokerIdUsersUsernameMutationKey() {
  return ['v1', '/v1/brokers/{broker-id}/users/{username}', 'PUT'] as const
}

export function getPutV1BrokersBrokerIdUsersUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.brokers>[0],
  params2: Parameters<ReturnType<typeof client.v1.brokers>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1BrokersBrokerIdUsersUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.brokers(params).users(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1BrokersBrokerIdUsersUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.brokers>[0],
  params2: Parameters<ReturnType<typeof client.v1.brokers>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1BrokersBrokerIdUsersUsernameMutationOptions<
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

export function getPostV1BrokersBrokerIdUsersUsernameMutationKey() {
  return ['v1', '/v1/brokers/{broker-id}/users/{username}', 'POST'] as const
}

export function getPostV1BrokersBrokerIdUsersUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.brokers>[0],
  params2: Parameters<ReturnType<typeof client.v1.brokers>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BrokersBrokerIdUsersUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.brokers(params).users(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BrokersBrokerIdUsersUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.brokers>[0],
  params2: Parameters<ReturnType<typeof client.v1.brokers>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BrokersBrokerIdUsersUsernameMutationOptions<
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

export function getDeleteV1BrokersBrokerIdUsersUsernameMutationKey() {
  return ['v1', '/v1/brokers/{broker-id}/users/{username}', 'DELETE'] as const
}

export function getDeleteV1BrokersBrokerIdUsersUsernameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.brokers>[0],
  params2: Parameters<ReturnType<typeof client.v1.brokers>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BrokersBrokerIdUsersUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.brokers(params).users(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BrokersBrokerIdUsersUsername<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.brokers>[0],
  params2: Parameters<ReturnType<typeof client.v1.brokers>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v1.brokers>['users']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.brokers>['users']>['delete']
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
  const mutationDefaults = getDeleteV1BrokersBrokerIdUsersUsernameMutationOptions<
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

export function getV1BrokersBrokerIdQueryKey(params: Parameters<typeof client.v1.brokers>[0]) {
  return ['v1', '/v1/brokers/{broker-id}', params] as const
}

export function getV1BrokersBrokerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.brokers>[0],
  options?: Parameters<ReturnType<typeof client.v1.brokers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BrokersBrokerIdQueryKey>
  >({
    queryKey: getV1BrokersBrokerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .brokers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BrokersBrokerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.brokers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BrokersBrokerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.brokers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BrokersBrokerIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BrokersBrokerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.brokers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BrokersBrokerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.brokers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BrokersBrokerIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1BrokersBrokerIdMutationKey() {
  return ['v1', '/v1/brokers/{broker-id}', 'PUT'] as const
}

export function getPutV1BrokersBrokerIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.brokers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.brokers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.brokers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1BrokersBrokerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.brokers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1BrokersBrokerId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.brokers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.brokers>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.brokers>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1BrokersBrokerIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1BrokersBrokerIdMutationKey() {
  return ['v1', '/v1/brokers/{broker-id}', 'DELETE'] as const
}

export function getDeleteV1BrokersBrokerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.brokers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.brokers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.brokers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BrokersBrokerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.brokers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BrokersBrokerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.brokers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.brokers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.brokers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1BrokersBrokerIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1BrokerEngineTypesQueryKey(
  options?: Parameters<(typeof client.v1)['broker-engine-types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/broker-engine-types', keyArgs] as const
}

export function getV1BrokerEngineTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['broker-engine-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['broker-engine-types']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['broker-engine-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['broker-engine-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BrokerEngineTypesQueryKey>
  >({
    queryKey: getV1BrokerEngineTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['broker-engine-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1BrokerEngineTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['broker-engine-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['broker-engine-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['broker-engine-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BrokerEngineTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['broker-engine-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BrokerEngineTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BrokerEngineTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['broker-engine-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['broker-engine-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['broker-engine-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BrokerEngineTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['broker-engine-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BrokerEngineTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1BrokerInstanceOptionsQueryKey(
  options?: Parameters<(typeof client.v1)['broker-instance-options']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/broker-instance-options', keyArgs] as const
}

export function getV1BrokerInstanceOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['broker-instance-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['broker-instance-options']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['broker-instance-options']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['broker-instance-options']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BrokerInstanceOptionsQueryKey>
  >({
    queryKey: getV1BrokerInstanceOptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['broker-instance-options'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1BrokerInstanceOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['broker-instance-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['broker-instance-options']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['broker-instance-options']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BrokerInstanceOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['broker-instance-options']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BrokerInstanceOptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BrokerInstanceOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['broker-instance-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['broker-instance-options']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['broker-instance-options']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BrokerInstanceOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['broker-instance-options']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BrokerInstanceOptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ConfigurationsConfigurationIdQueryKey(
  params: Parameters<typeof client.v1.configurations>[0],
) {
  return ['v1', '/v1/configurations/{configuration-id}', params] as const
}

export function getV1ConfigurationsConfigurationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: Parameters<ReturnType<typeof client.v1.configurations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConfigurationsConfigurationIdQueryKey>
  >({
    queryKey: getV1ConfigurationsConfigurationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .configurations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConfigurationsConfigurationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigurationsConfigurationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.configurations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ConfigurationsConfigurationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConfigurationsConfigurationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigurationsConfigurationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.configurations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ConfigurationsConfigurationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1ConfigurationsConfigurationIdMutationKey() {
  return ['v1', '/v1/configurations/{configuration-id}', 'PUT'] as const
}

export function getPutV1ConfigurationsConfigurationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.configurations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.configurations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.configurations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ConfigurationsConfigurationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.configurations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ConfigurationsConfigurationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.configurations>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.configurations>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ConfigurationsConfigurationIdMutationOptions<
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

export function getV1ConfigurationsConfigurationIdRevisionsConfigurationRevisionQueryKey(
  params: Parameters<typeof client.v1.configurations>[0],
  params2: Parameters<ReturnType<typeof client.v1.configurations>['revisions']>[0],
) {
  return [
    'v1',
    '/v1/configurations/{configuration-id}/revisions/{configuration-revision}',
    params,
    params2,
  ] as const
}

export function getV1ConfigurationsConfigurationIdRevisionsConfigurationRevisionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  params2: Parameters<ReturnType<typeof client.v1.configurations>['revisions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConfigurationsConfigurationIdRevisionsConfigurationRevisionQueryKey>
  >({
    queryKey: getV1ConfigurationsConfigurationIdRevisionsConfigurationRevisionQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .configurations(params)
        .revisions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConfigurationsConfigurationIdRevisionsConfigurationRevision<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  params2: Parameters<ReturnType<typeof client.v1.configurations>['revisions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigurationsConfigurationIdRevisionsConfigurationRevisionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ConfigurationsConfigurationIdRevisionsConfigurationRevisionQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConfigurationsConfigurationIdRevisionsConfigurationRevision<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  params2: Parameters<ReturnType<typeof client.v1.configurations>['revisions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigurationsConfigurationIdRevisionsConfigurationRevisionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ConfigurationsConfigurationIdRevisionsConfigurationRevisionQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ConfigurationsConfigurationIdRevisionsQueryKey(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: Parameters<ReturnType<typeof client.v1.configurations>['revisions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/configurations/{configuration-id}/revisions', params, keyArgs] as const
}

export function getV1ConfigurationsConfigurationIdRevisionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: Parameters<ReturnType<typeof client.v1.configurations>['revisions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConfigurationsConfigurationIdRevisionsQueryKey>
  >({
    queryKey: getV1ConfigurationsConfigurationIdRevisionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .configurations(params)
        .revisions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConfigurationsConfigurationIdRevisions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigurationsConfigurationIdRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.configurations>['revisions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ConfigurationsConfigurationIdRevisionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConfigurationsConfigurationIdRevisions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigurationsConfigurationIdRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.configurations>['revisions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ConfigurationsConfigurationIdRevisionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BrokersBrokerIdUsersQueryKey(
  params: Parameters<typeof client.v1.brokers>[0],
  options?: Parameters<ReturnType<typeof client.v1.brokers>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/brokers/{broker-id}/users', params, keyArgs] as const
}

export function getV1BrokersBrokerIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.brokers>[0],
  options?: Parameters<ReturnType<typeof client.v1.brokers>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BrokersBrokerIdUsersQueryKey>
  >({
    queryKey: getV1BrokersBrokerIdUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .brokers(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BrokersBrokerIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.brokers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BrokersBrokerIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.brokers>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BrokersBrokerIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BrokersBrokerIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.brokers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BrokersBrokerIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.brokers>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BrokersBrokerIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1BrokersBrokerIdPromoteMutationKey() {
  return ['v1', '/v1/brokers/{broker-id}/promote', 'POST'] as const
}

export function getPostV1BrokersBrokerIdPromoteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['promote']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.brokers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['promote']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.brokers>['promote']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.brokers>['promote']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BrokersBrokerIdPromoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.brokers(params).promote.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BrokersBrokerIdPromote<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['promote']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.brokers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['promote']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.brokers>['promote']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.brokers>['promote']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BrokersBrokerIdPromoteMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1BrokersBrokerIdRebootMutationKey() {
  return ['v1', '/v1/brokers/{broker-id}/reboot', 'POST'] as const
}

export function getPostV1BrokersBrokerIdRebootMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['reboot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.brokers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['reboot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.brokers>['reboot']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.brokers>['reboot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BrokersBrokerIdRebootMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.brokers(params).reboot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BrokersBrokerIdReboot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['reboot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.brokers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.brokers>['reboot']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.brokers>['reboot']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.brokers>['reboot']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BrokersBrokerIdRebootMutationOptions<TError, TOnMutateResult>(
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
