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

export function getV1OperationsQueryKey(options?: Parameters<typeof client.v1.operations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/operations', keyArgs] as const
}

export function getV1OperationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.operations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.operations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.operations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1OperationsQueryKey>
  >({
    queryKey: getV1OperationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.operations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Operations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.operations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.operations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.operations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1OperationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Operations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.operations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.operations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.operations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1OperationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ServicesQueryKey(options?: Parameters<typeof client.v1.services.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/services', keyArgs] as const
}

export function getV1ServicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.services.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.services.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.services.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ServicesQueryKey>
  >({
    queryKey: getV1ServicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Services<
  TData = Extract<Awaited<ReturnType<typeof client.v1.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.services.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ServicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Services<
  TData = Extract<Awaited<ReturnType<typeof client.v1.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.services.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ServicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ServicesMutationKey() {
  return ['v1', '/v1/services', 'POST'] as const
}

export function getPostV1ServicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.services.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.services.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.services.post>[0]
      options?: Parameters<typeof client.v1.services.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.services.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Services<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.services.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.services.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.services.post>[0]
          options?: Parameters<typeof client.v1.services.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ServicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ServicesServiceNameQueryKey(params: Parameters<typeof client.v1.services>[0]) {
  return ['v1', '/v1/services/{serviceName}', params] as const
}

export function getV1ServicesServiceNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.services>[0],
  options?: Parameters<ReturnType<typeof client.v1.services>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.services>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ServicesServiceNameQueryKey>
  >({
    queryKey: getV1ServicesServiceNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .services(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ServicesServiceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.services>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.services>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServicesServiceNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ServicesServiceNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ServicesServiceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.services>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.services>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServicesServiceNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ServicesServiceNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1ServicesServiceNameMutationKey() {
  return ['v1', '/v1/services/{serviceName}', 'DELETE'] as const
}

export function getDeleteV1ServicesServiceNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.services>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.services>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.services>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ServicesServiceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.services(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ServicesServiceName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.services>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.services>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.services>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1ServicesServiceNameMutationOptions<TError, TOnMutateResult>(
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

export function getV1ServicesServiceNameConfigQueryKey(
  params: Parameters<typeof client.v1.services>[0],
  options?: Parameters<ReturnType<typeof client.v1.services>['config']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/services/{serviceName}/config', params, keyArgs] as const
}

export function getV1ServicesServiceNameConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.services>[0],
  options?: Parameters<ReturnType<typeof client.v1.services>['config']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.services>['config']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ServicesServiceNameConfigQueryKey>
  >({
    queryKey: getV1ServicesServiceNameConfigQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .services(params)
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ServicesServiceNameConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.services>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.services>['config']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServicesServiceNameConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.services>['config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ServicesServiceNameConfigQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ServicesServiceNameConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.services>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.services>['config']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServicesServiceNameConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.services>['config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ServicesServiceNameConfigQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ServicesServiceNameConfigsQueryKey(
  params: Parameters<typeof client.v1.services>[0],
  options?: Parameters<ReturnType<typeof client.v1.services>['configs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/services/{serviceName}/configs', params, keyArgs] as const
}

export function getV1ServicesServiceNameConfigsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.services>[0],
  options?: Parameters<ReturnType<typeof client.v1.services>['configs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ServicesServiceNameConfigsQueryKey>
  >({
    queryKey: getV1ServicesServiceNameConfigsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .services(params)
        .configs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ServicesServiceNameConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.services>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServicesServiceNameConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.services>['configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ServicesServiceNameConfigsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ServicesServiceNameConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.services>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServicesServiceNameConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.services>['configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ServicesServiceNameConfigsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ServicesServiceNameConfigsMutationKey() {
  return ['v1', '/v1/services/{serviceName}/configs', 'POST'] as const
}

export function getPostV1ServicesServiceNameConfigsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.services>['configs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.services>['configs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ServicesServiceNameConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.services(params).configs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ServicesServiceNameConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.services>['configs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.services>['configs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ServicesServiceNameConfigsMutationOptions<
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

export function getV1ServicesServiceNameConfigsConfigIdQueryKey(
  params: Parameters<typeof client.v1.services>[0],
  params2: Parameters<ReturnType<typeof client.v1.services>['configs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.services>['configs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/services/{serviceName}/configs/{configId}', params, params2, keyArgs] as const
}

export function getV1ServicesServiceNameConfigsConfigIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.services>['configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.services>['configs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.services>[0],
  params2: Parameters<ReturnType<typeof client.v1.services>['configs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.services>['configs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.services>['configs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ServicesServiceNameConfigsConfigIdQueryKey>
  >({
    queryKey: getV1ServicesServiceNameConfigsConfigIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .services(params)
        .configs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ServicesServiceNameConfigsConfigId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.services>['configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.services>['configs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.services>[0],
  params2: Parameters<ReturnType<typeof client.v1.services>['configs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.services>['configs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServicesServiceNameConfigsConfigIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.services>['configs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ServicesServiceNameConfigsConfigIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ServicesServiceNameConfigsConfigId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.services>['configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.services>['configs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.services>[0],
  params2: Parameters<ReturnType<typeof client.v1.services>['configs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.services>['configs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServicesServiceNameConfigsConfigIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.services>['configs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ServicesServiceNameConfigsConfigIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ServicesServiceNameConfigsSubmitMutationKey() {
  return ['v1', '/v1/services/{serviceName}/configs:submit', 'POST'] as const
}

export function getPostV1ServicesServiceNameConfigsSubmitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs:submit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs:submit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.services>['configs:submit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.services>['configs:submit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ServicesServiceNameConfigsSubmitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.services(params)['configs:submit'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ServicesServiceNameConfigsSubmit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs:submit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs:submit']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.services>['configs:submit']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.services>['configs:submit']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ServicesServiceNameConfigsSubmitMutationOptions<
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

export function getV1ServicesServiceNameRolloutsQueryKey(
  params: Parameters<typeof client.v1.services>[0],
  options?: Parameters<ReturnType<typeof client.v1.services>['rollouts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/services/{serviceName}/rollouts', params, keyArgs] as const
}

export function getV1ServicesServiceNameRolloutsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['rollouts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['rollouts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.services>[0],
  options?: Parameters<ReturnType<typeof client.v1.services>['rollouts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.services>['rollouts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ServicesServiceNameRolloutsQueryKey>
  >({
    queryKey: getV1ServicesServiceNameRolloutsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .services(params)
        .rollouts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ServicesServiceNameRollouts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['rollouts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['rollouts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.services>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.services>['rollouts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServicesServiceNameRolloutsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.services>['rollouts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ServicesServiceNameRolloutsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ServicesServiceNameRollouts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['rollouts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['rollouts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.services>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.services>['rollouts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServicesServiceNameRolloutsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.services>['rollouts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ServicesServiceNameRolloutsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ServicesServiceNameRolloutsMutationKey() {
  return ['v1', '/v1/services/{serviceName}/rollouts', 'POST'] as const
}

export function getPostV1ServicesServiceNameRolloutsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['rollouts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.services>['rollouts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.services>['rollouts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.services>['rollouts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ServicesServiceNameRolloutsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.services(params).rollouts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ServicesServiceNameRollouts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['rollouts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.services>['rollouts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.services>['rollouts']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.services>['rollouts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ServicesServiceNameRolloutsMutationOptions<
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

export function getV1ServicesServiceNameRolloutsRolloutIdQueryKey(
  params: Parameters<typeof client.v1.services>[0],
  params2: Parameters<ReturnType<typeof client.v1.services>['rollouts']>[0],
) {
  return ['v1', '/v1/services/{serviceName}/rollouts/{rolloutId}', params, params2] as const
}

export function getV1ServicesServiceNameRolloutsRolloutIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.services>['rollouts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.services>['rollouts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.services>[0],
  params2: Parameters<ReturnType<typeof client.v1.services>['rollouts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.services>['rollouts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.services>['rollouts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ServicesServiceNameRolloutsRolloutIdQueryKey>
  >({
    queryKey: getV1ServicesServiceNameRolloutsRolloutIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .services(params)
        .rollouts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ServicesServiceNameRolloutsRolloutId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.services>['rollouts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.services>['rollouts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.services>[0],
  params2: Parameters<ReturnType<typeof client.v1.services>['rollouts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.services>['rollouts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServicesServiceNameRolloutsRolloutIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.services>['rollouts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ServicesServiceNameRolloutsRolloutIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ServicesServiceNameRolloutsRolloutId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.services>['rollouts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.services>['rollouts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.services>[0],
  params2: Parameters<ReturnType<typeof client.v1.services>['rollouts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.services>['rollouts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServicesServiceNameRolloutsRolloutIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.services>['rollouts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ServicesServiceNameRolloutsRolloutIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ServicesGenerateConfigReportMutationKey() {
  return ['v1', '/v1/services:generateConfigReport', 'POST'] as const
}

export function getPostV1ServicesGenerateConfigReportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['services:generateConfigReport']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['services:generateConfigReport']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['services:generateConfigReport']['post']>[0]
      options?: Parameters<(typeof client.v1)['services:generateConfigReport']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ServicesGenerateConfigReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['services:generateConfigReport'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ServicesGenerateConfigReport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['services:generateConfigReport']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['services:generateConfigReport']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['services:generateConfigReport']['post']>[0]
          options?: Parameters<(typeof client.v1)['services:generateConfigReport']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ServicesGenerateConfigReportMutationOptions<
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

export function getV1NameQueryKey(params: Parameters<typeof client.v1>[0]) {
  return ['v1', '/v1/{name}', params] as const
}

export function getV1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1NameQueryKey>
  >({
    queryKey: getV1NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
