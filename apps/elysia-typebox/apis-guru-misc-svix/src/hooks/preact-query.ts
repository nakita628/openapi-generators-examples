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

export function getApiV1AppIndexQueryKey(options?: Parameters<typeof client.api.v1.app.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app/', keyArgs] as const
}

export function getApiV1AppIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.app.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.app.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.app.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.app.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AppIndexQueryKey>
  >({
    queryKey: getApiV1AppIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.app.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AppIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.app.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.app.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.app.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.app.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1AppIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1AppIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.app.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.app.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.app.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.app.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1AppIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1AppIndexMutationKey() {
  return ['api', '/api/v1/app/', 'POST'] as const
}

export function getPostApiV1AppIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.app.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.app.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.app.post>[0]
      options?: Parameters<typeof client.api.v1.app.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AppIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.app.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AppIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.app.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.app.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.app.post>[0]
          options?: Parameters<typeof client.api.v1.app.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AppIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1AppAppIdIndexQueryKey(params: Parameters<typeof client.api.v1.app>[0]) {
  return ['api', '/api/v1/app/{app_id}/', params] as const
}

export function getApiV1AppAppIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.app>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AppAppIdIndexQueryKey>
  >({
    queryKey: getApiV1AppAppIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AppAppIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.app>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1AppAppIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1AppAppIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.app>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1AppAppIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV1AppAppIdIndexMutationKey() {
  return ['api', '/api/v1/app/{app_id}/', 'PUT'] as const
}

export function getPutApiV1AppAppIdIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.app>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.app>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.app>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AppAppIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.app(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1AppAppIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.app>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.app>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1AppAppIdIndexMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1AppAppIdIndexMutationKey() {
  return ['api', '/api/v1/app/{app_id}/', 'DELETE'] as const
}

export function getDeleteApiV1AppAppIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.app>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.app>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.app>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AppAppIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.app(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AppAppIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.app>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.app>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1AppAppIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1AppAppIdAttemptEndpointEndpointIdIndexQueryKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/app/{app_id}/attempt/endpoint/{endpoint_id}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1AppAppIdAttemptEndpointEndpointIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AppAppIdAttemptEndpointEndpointIdIndexQueryKey>
  >({
    queryKey: getApiV1AppAppIdAttemptEndpointEndpointIdIndexQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .attempt.endpoint(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AppAppIdAttemptEndpointEndpointIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdAttemptEndpointEndpointIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AppAppIdAttemptEndpointEndpointIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AppAppIdAttemptEndpointEndpointIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdAttemptEndpointEndpointIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AppAppIdAttemptEndpointEndpointIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AppAppIdAttemptMsgMsgIdIndexQueryKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['attempt']['msg']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app/{app_id}/attempt/msg/{msg_id}/', params, params2, keyArgs] as const
}

export function getApiV1AppAppIdAttemptMsgMsgIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['attempt']['msg']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AppAppIdAttemptMsgMsgIdIndexQueryKey>
  >({
    queryKey: getApiV1AppAppIdAttemptMsgMsgIdIndexQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .attempt.msg(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AppAppIdAttemptMsgMsgIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['attempt']['msg']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdAttemptMsgMsgIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AppAppIdAttemptMsgMsgIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AppAppIdAttemptMsgMsgIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['attempt']['msg']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdAttemptMsgMsgIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AppAppIdAttemptMsgMsgIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AppAppIdEndpointIndexQueryKey(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app/{app_id}/endpoint/', params, keyArgs] as const
}

export function getApiV1AppAppIdEndpointIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AppAppIdEndpointIndexQueryKey>
  >({
    queryKey: getApiV1AppAppIdEndpointIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .endpoint.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AppAppIdEndpointIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdEndpointIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AppAppIdEndpointIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AppAppIdEndpointIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdEndpointIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AppAppIdEndpointIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AppAppIdEndpointIndexMutationKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/', 'POST'] as const
}

export function getPostApiV1AppAppIdEndpointIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.app>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AppAppIdEndpointIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.app(params).endpoint.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AppAppIdEndpointIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AppAppIdEndpointIndexMutationOptions<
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

export function getApiV1AppAppIdEndpointEndpointIdIndexQueryKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
) {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/', params, params2] as const
}

export function getApiV1AppAppIdEndpointEndpointIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdIndexQueryKey>
  >({
    queryKey: getApiV1AppAppIdEndpointEndpointIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .endpoint(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AppAppIdEndpointEndpointIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AppAppIdEndpointEndpointIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AppAppIdEndpointEndpointIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AppAppIdEndpointEndpointIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1AppAppIdEndpointEndpointIdIndexMutationKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/', 'PUT'] as const
}

export function getPutApiV1AppAppIdEndpointEndpointIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AppAppIdEndpointEndpointIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.app(params).endpoint(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1AppAppIdEndpointEndpointIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']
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
  const mutationDefaults = getPutApiV1AppAppIdEndpointEndpointIdIndexMutationOptions<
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

export function getDeleteApiV1AppAppIdEndpointEndpointIdIndexMutationKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/', 'DELETE'] as const
}

export function getDeleteApiV1AppAppIdEndpointEndpointIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AppAppIdEndpointEndpointIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .endpoint(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AppAppIdEndpointEndpointIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']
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
  const mutationDefaults = getDeleteApiV1AppAppIdEndpointEndpointIdIndexMutationOptions<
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

export function getApiV1AppAppIdEndpointEndpointIdHeadersIndexQueryKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
) {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/headers/', params, params2] as const
}

export function getApiV1AppAppIdEndpointEndpointIdHeadersIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdHeadersIndexQueryKey>
  >({
    queryKey: getApiV1AppAppIdEndpointEndpointIdHeadersIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .endpoint(params2)
        .headers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AppAppIdEndpointEndpointIdHeadersIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdHeadersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AppAppIdEndpointEndpointIdHeadersIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AppAppIdEndpointEndpointIdHeadersIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdHeadersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AppAppIdEndpointEndpointIdHeadersIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1AppAppIdEndpointEndpointIdHeadersIndexMutationKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/headers/', 'PUT'] as const
}

export function getPutApiV1AppAppIdEndpointEndpointIdHeadersIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AppAppIdEndpointEndpointIdHeadersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .endpoint(params2)
        .headers.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1AppAppIdEndpointEndpointIdHeadersIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']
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
  const mutationDefaults = getPutApiV1AppAppIdEndpointEndpointIdHeadersIndexMutationOptions<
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

export function getPatchApiV1AppAppIdEndpointEndpointIdHeadersIndexMutationKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/headers/', 'PATCH'] as const
}

export function getPatchApiV1AppAppIdEndpointEndpointIdHeadersIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AppAppIdEndpointEndpointIdHeadersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .endpoint(params2)
        .headers.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AppAppIdEndpointEndpointIdHeadersIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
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
  const mutationDefaults = getPatchApiV1AppAppIdEndpointEndpointIdHeadersIndexMutationOptions<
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

export function getApiV1AppAppIdEndpointEndpointIdMsgIndexQueryKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/app/{app_id}/endpoint/{endpoint_id}/msg/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1AppAppIdEndpointEndpointIdMsgIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdMsgIndexQueryKey>
  >({
    queryKey: getApiV1AppAppIdEndpointEndpointIdMsgIndexQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .endpoint(params2)
        .msg.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AppAppIdEndpointEndpointIdMsgIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdMsgIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AppAppIdEndpointEndpointIdMsgIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AppAppIdEndpointEndpointIdMsgIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdMsgIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AppAppIdEndpointEndpointIdMsgIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AppAppIdEndpointEndpointIdRecoverIndexMutationKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/recover/', 'POST'] as const
}

export function getPostApiV1AppAppIdEndpointEndpointIdRecoverIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AppAppIdEndpointEndpointIdRecoverIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .endpoint(params2)
        .recover.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AppAppIdEndpointEndpointIdRecoverIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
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
  const mutationDefaults = getPostApiV1AppAppIdEndpointEndpointIdRecoverIndexMutationOptions<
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

export function getPostApiV1AppAppIdEndpointEndpointIdReplayMissingIndexMutationKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/replay-missing/', 'POST'] as const
}

export function getPostApiV1AppAppIdEndpointEndpointIdReplayMissingIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['replay-missing']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['replay-missing']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['replay-missing']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['replay-missing']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AppAppIdEndpointEndpointIdReplayMissingIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .endpoint(params2)
        ['replay-missing'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AppAppIdEndpointEndpointIdReplayMissingIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['replay-missing']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['replay-missing']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['replay-missing']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['replay-missing']['post']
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
  const mutationDefaults = getPostApiV1AppAppIdEndpointEndpointIdReplayMissingIndexMutationOptions<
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

export function getApiV1AppAppIdEndpointEndpointIdSecretIndexQueryKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
) {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/secret/', params, params2] as const
}

export function getApiV1AppAppIdEndpointEndpointIdSecretIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdSecretIndexQueryKey>
  >({
    queryKey: getApiV1AppAppIdEndpointEndpointIdSecretIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .endpoint(params2)
        .secret.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AppAppIdEndpointEndpointIdSecretIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdSecretIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AppAppIdEndpointEndpointIdSecretIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AppAppIdEndpointEndpointIdSecretIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdSecretIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AppAppIdEndpointEndpointIdSecretIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AppAppIdEndpointEndpointIdSecretRotateIndexMutationKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/secret/rotate/', 'POST'] as const
}

export function getPostApiV1AppAppIdEndpointEndpointIdSecretRotateIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AppAppIdEndpointEndpointIdSecretRotateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .endpoint(params2)
        .secret.rotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AppAppIdEndpointEndpointIdSecretRotateIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.app>['endpoint']
              >['secret']['rotate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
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
  const mutationDefaults = getPostApiV1AppAppIdEndpointEndpointIdSecretRotateIndexMutationOptions<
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

export function getApiV1AppAppIdEndpointEndpointIdStatsIndexQueryKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/app/{app_id}/endpoint/{endpoint_id}/stats/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1AppAppIdEndpointEndpointIdStatsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdStatsIndexQueryKey>
  >({
    queryKey: getApiV1AppAppIdEndpointEndpointIdStatsIndexQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .endpoint(params2)
        .stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AppAppIdEndpointEndpointIdStatsIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdStatsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AppAppIdEndpointEndpointIdStatsIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AppAppIdEndpointEndpointIdStatsIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdStatsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AppAppIdEndpointEndpointIdStatsIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AppAppIdEndpointEndpointIdTransformationIndexQueryKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
) {
  return [
    'api',
    '/api/v1/app/{app_id}/endpoint/{endpoint_id}/transformation/',
    params,
    params2,
  ] as const
}

export function getApiV1AppAppIdEndpointEndpointIdTransformationIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdTransformationIndexQueryKey>
  >({
    queryKey: getApiV1AppAppIdEndpointEndpointIdTransformationIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .endpoint(params2)
        .transformation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AppAppIdEndpointEndpointIdTransformationIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdTransformationIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AppAppIdEndpointEndpointIdTransformationIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AppAppIdEndpointEndpointIdTransformationIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdTransformationIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AppAppIdEndpointEndpointIdTransformationIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiV1AppAppIdEndpointEndpointIdTransformationIndexMutationKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/transformation/', 'PATCH'] as const
}

export function getPatchApiV1AppAppIdEndpointEndpointIdTransformationIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AppAppIdEndpointEndpointIdTransformationIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .endpoint(params2)
        .transformation.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AppAppIdEndpointEndpointIdTransformationIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.app>['endpoint']
              >['transformation']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['patch']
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
    getPatchApiV1AppAppIdEndpointEndpointIdTransformationIndexMutationOptions<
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

export function getApiV1AppAppIdIntegrationIndexQueryKey(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.app>['integration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app/{app_id}/integration/', params, keyArgs] as const
}

export function getApiV1AppAppIdIntegrationIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['integration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['integration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.app>['integration']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['integration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AppAppIdIntegrationIndexQueryKey>
  >({
    queryKey: getApiV1AppAppIdIntegrationIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .integration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AppAppIdIntegrationIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['integration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['integration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['integration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdIntegrationIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.app>['integration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AppAppIdIntegrationIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AppAppIdIntegrationIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['integration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['integration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['integration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdIntegrationIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.app>['integration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AppAppIdIntegrationIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AppAppIdIntegrationIndexMutationKey() {
  return ['api', '/api/v1/app/{app_id}/integration/', 'POST'] as const
}

export function getPostApiV1AppAppIdIntegrationIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['integration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.app>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['integration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.app>['integration']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.app>['integration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AppAppIdIntegrationIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.app(params).integration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AppAppIdIntegrationIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['integration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['integration']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.app>['integration']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.app>['integration']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AppAppIdIntegrationIndexMutationOptions<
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

export function getApiV1AppAppIdIntegrationIntegIdIndexQueryKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
) {
  return ['api', '/api/v1/app/{app_id}/integration/{integ_id}/', params, params2] as const
}

export function getApiV1AppAppIdIntegrationIntegIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AppAppIdIntegrationIntegIdIndexQueryKey>
  >({
    queryKey: getApiV1AppAppIdIntegrationIntegIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .integration(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AppAppIdIntegrationIntegIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdIntegrationIntegIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AppAppIdIntegrationIntegIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AppAppIdIntegrationIntegIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdIntegrationIntegIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AppAppIdIntegrationIntegIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1AppAppIdIntegrationIntegIdIndexMutationKey() {
  return ['api', '/api/v1/app/{app_id}/integration/{integ_id}/', 'PUT'] as const
}

export function getPutApiV1AppAppIdIntegrationIntegIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AppAppIdIntegrationIntegIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .integration(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1AppAppIdIntegrationIntegIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['put']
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
  const mutationDefaults = getPutApiV1AppAppIdIntegrationIntegIdIndexMutationOptions<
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

export function getDeleteApiV1AppAppIdIntegrationIntegIdIndexMutationKey() {
  return ['api', '/api/v1/app/{app_id}/integration/{integ_id}/', 'DELETE'] as const
}

export function getDeleteApiV1AppAppIdIntegrationIntegIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AppAppIdIntegrationIntegIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .integration(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AppAppIdIntegrationIntegIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['delete']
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
  const mutationDefaults = getDeleteApiV1AppAppIdIntegrationIntegIdIndexMutationOptions<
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

export function getApiV1AppAppIdIntegrationIntegIdKeyIndexQueryKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
) {
  return ['api', '/api/v1/app/{app_id}/integration/{integ_id}/key/', params, params2] as const
}

export function getApiV1AppAppIdIntegrationIntegIdKeyIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AppAppIdIntegrationIntegIdKeyIndexQueryKey>
  >({
    queryKey: getApiV1AppAppIdIntegrationIntegIdKeyIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .integration(params2)
        .key.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AppAppIdIntegrationIntegIdKeyIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdIntegrationIntegIdKeyIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AppAppIdIntegrationIntegIdKeyIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AppAppIdIntegrationIntegIdKeyIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdIntegrationIntegIdKeyIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AppAppIdIntegrationIntegIdKeyIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AppAppIdIntegrationIntegIdKeyRotateIndexMutationKey() {
  return ['api', '/api/v1/app/{app_id}/integration/{integ_id}/key/rotate/', 'POST'] as const
}

export function getPostApiV1AppAppIdIntegrationIntegIdKeyRotateIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['rotate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['rotate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['rotate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['rotate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AppAppIdIntegrationIntegIdKeyRotateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .integration(params2)
        .key.rotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AppAppIdIntegrationIntegIdKeyRotateIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['rotate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.app>['integration']
              >['key']['rotate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['rotate']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['rotate']['post']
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
  const mutationDefaults = getPostApiV1AppAppIdIntegrationIntegIdKeyRotateIndexMutationOptions<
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

export function getApiV1AppAppIdMsgIndexQueryKey(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app/{app_id}/msg/', params, keyArgs] as const
}

export function getApiV1AppAppIdMsgIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AppAppIdMsgIndexQueryKey>
  >({
    queryKey: getApiV1AppAppIdMsgIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .msg.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AppAppIdMsgIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdMsgIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AppAppIdMsgIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AppAppIdMsgIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdMsgIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AppAppIdMsgIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AppAppIdMsgIndexMutationKey() {
  return ['api', '/api/v1/app/{app_id}/msg/', 'POST'] as const
}

export function getPostApiV1AppAppIdMsgIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.app>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.app>['msg']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AppAppIdMsgIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.app(params).msg.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AppAppIdMsgIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.app>['msg']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AppAppIdMsgIndexMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1AppAppIdMsgMsgIdIndexQueryKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
) {
  return ['api', '/api/v1/app/{app_id}/msg/{msg_id}/', params, params2] as const
}

export function getApiV1AppAppIdMsgMsgIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AppAppIdMsgMsgIdIndexQueryKey>
  >({
    queryKey: getApiV1AppAppIdMsgMsgIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .msg(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AppAppIdMsgMsgIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdMsgMsgIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AppAppIdMsgMsgIdIndexQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AppAppIdMsgMsgIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdMsgMsgIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AppAppIdMsgMsgIdIndexQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AppAppIdMsgMsgIdAttemptIndexQueryKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app/{app_id}/msg/{msg_id}/attempt/', params, params2, keyArgs] as const
}

export function getApiV1AppAppIdMsgMsgIdAttemptIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AppAppIdMsgMsgIdAttemptIndexQueryKey>
  >({
    queryKey: getApiV1AppAppIdMsgMsgIdAttemptIndexQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .msg(params2)
        .attempt.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AppAppIdMsgMsgIdAttemptIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdMsgMsgIdAttemptIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AppAppIdMsgMsgIdAttemptIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AppAppIdMsgMsgIdAttemptIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdMsgMsgIdAttemptIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AppAppIdMsgMsgIdAttemptIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AppAppIdMsgMsgIdAttemptAttemptIdIndexQueryKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>[0],
) {
  return [
    'api',
    '/api/v1/app/{app_id}/msg/{msg_id}/attempt/{attempt_id}/',
    params,
    params2,
    params3,
  ] as const
}

export function getApiV1AppAppIdMsgMsgIdAttemptAttemptIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AppAppIdMsgMsgIdAttemptAttemptIdIndexQueryKey>
  >({
    queryKey: getApiV1AppAppIdMsgMsgIdAttemptAttemptIdIndexQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .msg(params2)
        .attempt(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AppAppIdMsgMsgIdAttemptAttemptIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdMsgMsgIdAttemptAttemptIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AppAppIdMsgMsgIdAttemptAttemptIdIndexQueryOptions<TData, TError>(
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

export function useSuspenseApiV1AppAppIdMsgMsgIdAttemptAttemptIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdMsgMsgIdAttemptAttemptIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AppAppIdMsgMsgIdAttemptAttemptIdIndexQueryOptions<TData, TError>(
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

export function getDeleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentIndexMutationKey() {
  return [
    'api',
    '/api/v1/app/{app_id}/msg/{msg_id}/attempt/{attempt_id}/content/',
    'DELETE',
  ] as const
}

export function getDeleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
        >['content']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
          >['content']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
        >['content']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
        >['content']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .msg(params2)
        .attempt(params3)
        .content.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
        >['content']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
              >['content']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
            >['content']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
            >['content']['delete']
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
    getDeleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentIndexMutationOptions<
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

export function getDeleteApiV1AppAppIdMsgMsgIdContentIndexMutationKey() {
  return ['api', '/api/v1/app/{app_id}/msg/{msg_id}/content/', 'DELETE'] as const
}

export function getDeleteApiV1AppAppIdMsgMsgIdContentIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AppAppIdMsgMsgIdContentIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .msg(params2)
        .content.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AppAppIdMsgMsgIdContentIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']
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
  const mutationDefaults = getDeleteApiV1AppAppIdMsgMsgIdContentIndexMutationOptions<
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

export function getApiV1AppAppIdMsgMsgIdEndpointIndexQueryKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app/{app_id}/msg/{msg_id}/endpoint/', params, params2, keyArgs] as const
}

export function getApiV1AppAppIdMsgMsgIdEndpointIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AppAppIdMsgMsgIdEndpointIndexQueryKey>
  >({
    queryKey: getApiV1AppAppIdMsgMsgIdEndpointIndexQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .msg(params2)
        .endpoint.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AppAppIdMsgMsgIdEndpointIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdMsgMsgIdEndpointIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AppAppIdMsgMsgIdEndpointIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AppAppIdMsgMsgIdEndpointIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdMsgMsgIdEndpointIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AppAppIdMsgMsgIdEndpointIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttemptIndexQueryKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
    >['attempt']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/app/{app_id}/msg/{msg_id}/endpoint/{endpoint_id}/attempt/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttemptIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
        >['attempt']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
        >['attempt']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
    >['attempt']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
          >['attempt']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttemptIndexQueryKey>
  >({
    queryKey: getApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttemptIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .msg(params2)
        .endpoint(params3)
        .attempt.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttemptIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
        >['attempt']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
        >['attempt']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
              >['attempt']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttemptIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
      >['attempt']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttemptIndexQueryOptions<TData, TError>(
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

export function useSuspenseApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttemptIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
        >['attempt']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
        >['attempt']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
              >['attempt']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttemptIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
      >['attempt']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttemptIndexQueryOptions<TData, TError>(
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

export function getPostApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendIndexMutationKey() {
  return [
    'api',
    '/api/v1/app/{app_id}/msg/{msg_id}/endpoint/{endpoint_id}/resend/',
    'POST',
  ] as const
}

export function getPostApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
        >['resend']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
          >['resend']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
        >['resend']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
        >['resend']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(params)
        .msg(params2)
        .endpoint(params3)
        .resend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
        >['resend']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
              >['resend']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
            >['resend']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
            >['resend']['post']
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
  const mutationDefaults = getPostApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendIndexMutationOptions<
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

export function getPostApiV1AuthAppPortalAccessAppIdIndexMutationKey() {
  return ['api', '/api/v1/auth/app-portal-access/{app_id}/', 'POST'] as const
}

export function getPostApiV1AuthAppPortalAccessAppIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1.auth)['app-portal-access']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AuthAppPortalAccessAppIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.auth['app-portal-access'](params).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AuthAppPortalAccessAppIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1.auth)['app-portal-access']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']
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
  const mutationDefaults = getPostApiV1AuthAppPortalAccessAppIdIndexMutationOptions<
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

export function getPostApiV1AuthAppAppIdExpireAllIndexMutationKey() {
  return ['api', '/api/v1/auth/app/{app_id}/expire-all/', 'POST'] as const
}

export function getPostApiV1AuthAppAppIdExpireAllIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.auth.app>['expire-all']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.auth.app>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.auth.app>['expire-all']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.auth.app>['expire-all']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.auth.app>['expire-all']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AuthAppAppIdExpireAllIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.auth.app(params)['expire-all'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AuthAppAppIdExpireAllIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.auth.app>['expire-all']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.auth.app>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.auth.app>['expire-all']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.auth.app>['expire-all']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.auth.app>['expire-all']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AuthAppAppIdExpireAllIndexMutationOptions<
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

export function getPostApiV1AuthDashboardAccessAppIdIndexMutationKey() {
  return ['api', '/api/v1/auth/dashboard-access/{app_id}/', 'POST'] as const
}

export function getPostApiV1AuthDashboardAccessAppIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.auth)['dashboard-access']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1.auth)['dashboard-access']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1.auth)['dashboard-access']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.v1.auth)['dashboard-access']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.api.v1.auth)['dashboard-access']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AuthDashboardAccessAppIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.auth['dashboard-access'](params).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AuthDashboardAccessAppIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.auth)['dashboard-access']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1.auth)['dashboard-access']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1.auth)['dashboard-access']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api.v1.auth)['dashboard-access']>['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1.auth)['dashboard-access']>['post']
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
  const mutationDefaults = getPostApiV1AuthDashboardAccessAppIdIndexMutationOptions<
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

export function getPostApiV1AuthLogoutIndexMutationKey() {
  return ['api', '/api/v1/auth/logout/', 'POST'] as const
}

export function getPostApiV1AuthLogoutIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.auth.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.auth.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.auth.logout.post>[0]
      options?: Parameters<typeof client.api.v1.auth.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AuthLogoutIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.auth.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AuthLogoutIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.auth.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.auth.logout.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v1.auth.logout.post>[0]
          options?: Parameters<typeof client.api.v1.auth.logout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AuthLogoutIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1BackgroundTaskIndexQueryKey(
  options?: Parameters<(typeof client.api.v1)['background-task']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/background-task/', keyArgs] as const
}

export function getApiV1BackgroundTaskIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['background-task']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['background-task']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['background-task']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['background-task']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BackgroundTaskIndexQueryKey>
  >({
    queryKey: getApiV1BackgroundTaskIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['background-task'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BackgroundTaskIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['background-task']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['background-task']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['background-task']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BackgroundTaskIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['background-task']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1BackgroundTaskIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1BackgroundTaskIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['background-task']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['background-task']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['background-task']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BackgroundTaskIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['background-task']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1BackgroundTaskIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1BackgroundTaskTaskIdIndexQueryKey(
  params: Parameters<(typeof client.api.v1)['background-task']>[0],
) {
  return ['api', '/api/v1/background-task/{task_id}/', params] as const
}

export function getApiV1BackgroundTaskTaskIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['background-task']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['background-task']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['background-task']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['background-task']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['background-task']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BackgroundTaskTaskIdIndexQueryKey>
  >({
    queryKey: getApiV1BackgroundTaskTaskIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['background-task'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BackgroundTaskTaskIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['background-task']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['background-task']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['background-task']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['background-task']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BackgroundTaskTaskIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['background-task']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BackgroundTaskTaskIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BackgroundTaskTaskIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['background-task']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['background-task']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['background-task']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['background-task']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BackgroundTaskTaskIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['background-task']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BackgroundTaskTaskIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1EventTypeIndexQueryKey(
  options?: Parameters<(typeof client.api.v1)['event-type']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/event-type/', keyArgs] as const
}

export function getApiV1EventTypeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.api.v1)['event-type']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EventTypeIndexQueryKey>
  >({
    queryKey: getApiV1EventTypeIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['event-type'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EventTypeIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EventTypeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['event-type']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1EventTypeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1EventTypeIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EventTypeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['event-type']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1EventTypeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1EventTypeIndexMutationKey() {
  return ['api', '/api/v1/event-type/', 'POST'] as const
}

export function getPostApiV1EventTypeIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['event-type']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['event-type']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['event-type']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['event-type']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1EventTypeIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['event-type'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1EventTypeIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['event-type']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['event-type']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['event-type']['post']>[0]
          options?: Parameters<(typeof client.api.v1)['event-type']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1EventTypeIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1EventTypeEventTypeNameIndexQueryKey(
  params: Parameters<(typeof client.api.v1)['event-type']>[0],
) {
  return ['api', '/api/v1/event-type/{event_type_name}/', params] as const
}

export function getApiV1EventTypeEventTypeNameIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['event-type']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EventTypeEventTypeNameIndexQueryKey>
  >({
    queryKey: getApiV1EventTypeEventTypeNameIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['event-type'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EventTypeEventTypeNameIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['event-type']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EventTypeEventTypeNameIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1EventTypeEventTypeNameIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EventTypeEventTypeNameIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['event-type']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EventTypeEventTypeNameIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1EventTypeEventTypeNameIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1EventTypeEventTypeNameIndexMutationKey() {
  return ['api', '/api/v1/event-type/{event_type_name}/', 'PUT'] as const
}

export function getPutApiV1EventTypeEventTypeNameIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['event-type']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1EventTypeEventTypeNameIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['event-type'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1EventTypeEventTypeNameIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['event-type']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1EventTypeEventTypeNameIndexMutationOptions<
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

export function getDeleteApiV1EventTypeEventTypeNameIndexMutationKey() {
  return ['api', '/api/v1/event-type/{event_type_name}/', 'DELETE'] as const
}

export function getDeleteApiV1EventTypeEventTypeNameIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['event-type']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1EventTypeEventTypeNameIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['event-type'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1EventTypeEventTypeNameIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['event-type']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1EventTypeEventTypeNameIndexMutationOptions<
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

export function getApiV1HealthIndexQueryKey() {
  return ['api', '/api/v1/health/'] as const
}

export function getApiV1HealthIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1HealthIndexQueryKey>
  >({
    queryKey: getApiV1HealthIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1HealthIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1HealthIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1HealthIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1HealthIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1HealthIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1HealthIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
