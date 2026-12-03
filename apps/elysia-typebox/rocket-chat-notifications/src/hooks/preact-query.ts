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

export function getApiV1BannersIdQueryKey(
  params: Parameters<typeof client.api.v1.banners>[0],
  options: Parameters<ReturnType<typeof client.api.v1.banners>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/banners/{id}', params, keyArgs] as const
}

export function getApiV1BannersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.banners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.banners>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.banners>[0],
  options: Parameters<ReturnType<typeof client.api.v1.banners>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.banners>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BannersIdQueryKey>
  >({
    queryKey: getApiV1BannersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .banners(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BannersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.banners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.banners>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.banners>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.banners>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BannersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.banners>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1BannersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1BannersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.banners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.banners>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.banners>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.banners>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BannersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.banners>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1BannersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1BannersQueryKey(options: Parameters<typeof client.api.v1.banners.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/banners', keyArgs] as const
}

export function getApiV1BannersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.banners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.banners.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.banners.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.banners.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BannersQueryKey>
  >({
    queryKey: getApiV1BannersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.banners.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Banners<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.banners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.banners.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.banners.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BannersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.banners.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1BannersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Banners<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.banners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.banners.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.banners.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BannersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.banners.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1BannersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1BannersDismissMutationKey() {
  return ['api', '/api/v1/banners.dismiss', 'POST'] as const
}

export function getPostApiV1BannersDismissMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['banners.dismiss']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['banners.dismiss']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['banners.dismiss']['post']>[0]
      options: Parameters<(typeof client.api.v1)['banners.dismiss']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BannersDismissMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['banners.dismiss'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BannersDismiss<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['banners.dismiss']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['banners.dismiss']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['banners.dismiss']['post']>[0]
          options: Parameters<(typeof client.api.v1)['banners.dismiss']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1BannersDismissMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1PushGetQueryKey(
  options: Parameters<(typeof client.api.v1)['push.get']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/push.get', keyArgs] as const
}

export function getApiV1PushGetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['push.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['push.get']['get']>>['error'], null>,
>(options: Parameters<(typeof client.api.v1)['push.get']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['push.get']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PushGetQueryKey>
  >({
    queryKey: getApiV1PushGetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['push.get'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1PushGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['push.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['push.get']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['push.get']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PushGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['push.get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1PushGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1PushGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['push.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['push.get']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['push.get']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PushGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['push.get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1PushGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1PushTokenMutationKey() {
  return ['api', '/api/v1/push.token', 'POST'] as const
}

export function getPostApiV1PushTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['push.token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['push.token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['push.token']['post']>[0]
      options: Parameters<(typeof client.api.v1)['push.token']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PushTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['push.token'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PushToken<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['push.token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['push.token']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['push.token']['post']>[0]
          options: Parameters<(typeof client.api.v1)['push.token']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1PushTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1PushTokenMutationKey() {
  return ['api', '/api/v1/push.token', 'DELETE'] as const
}

export function getDeleteApiV1PushTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['push.token']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['push.token']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['push.token']['delete']>[0]
      options: Parameters<(typeof client.api.v1)['push.token']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1PushTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['push.token'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1PushToken<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['push.token']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['push.token']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['push.token']['delete']>[0]
          options: Parameters<(typeof client.api.v1)['push.token']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1PushTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1PushInfoQueryKey() {
  return ['api', '/api/v1/push.info'] as const
}

export function getApiV1PushInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['push.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['push.info']['get']>>['error'], null>,
>(options: Parameters<(typeof client.api.v1)['push.info']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['push.info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PushInfoQueryKey>
  >({
    queryKey: getApiV1PushInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['push.info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1PushInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['push.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['push.info']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['push.info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PushInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['push.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1PushInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1PushInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['push.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['push.info']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['push.info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PushInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['push.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1PushInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1PushTestMutationKey() {
  return ['api', '/api/v1/push.test', 'POST'] as const
}

export function getPostApiV1PushTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['push.test']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['push.test']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1)['push.test']['post']>[0]
      options: Parameters<(typeof client.api.v1)['push.test']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PushTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['push.test'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PushTest<
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['push.test']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['push.test']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.v1)['push.test']['post']>[0]
          options: Parameters<(typeof client.api.v1)['push.test']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1PushTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
