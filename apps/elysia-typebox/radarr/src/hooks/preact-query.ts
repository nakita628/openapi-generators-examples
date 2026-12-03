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

export function getContentKey() {
  return ['content'] as const
}

export function getFeedKey() {
  return ['feed'] as const
}

export function getLoggedoutKey() {
  return ['loggedout'] as const
}

export function getLoginKey() {
  return ['login'] as const
}

export function getLogoutKey() {
  return ['logout'] as const
}

export function getPingKey() {
  return ['ping'] as const
}

export function getPathKey() {
  return ['{path}'] as const
}

export function getApiV3AlttitleQueryKey(
  options?: Parameters<typeof client.api.v3.alttitle.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/alttitle', keyArgs] as const
}

export function getApiV3AlttitleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.alttitle.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.alttitle.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.alttitle.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.alttitle.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3AlttitleQueryKey>
  >({
    queryKey: getApiV3AlttitleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.alttitle.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Alttitle<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.alttitle.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.alttitle.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.alttitle.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AlttitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.alttitle.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3AlttitleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Alttitle<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.alttitle.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.alttitle.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.alttitle.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AlttitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.alttitle.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3AlttitleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3AlttitleIdQueryKey(params: Parameters<typeof client.api.v3.alttitle>[0]) {
  return ['api', '/api/v3/alttitle/{id}', params] as const
}

export function getApiV3AlttitleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.alttitle>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.alttitle>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.alttitle>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.alttitle>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.alttitle>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3AlttitleIdQueryKey>
  >({
    queryKey: getApiV3AlttitleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .alttitle(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3AlttitleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.alttitle>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.alttitle>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.alttitle>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.alttitle>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AlttitleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.alttitle>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3AlttitleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3AlttitleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.alttitle>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.alttitle>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.alttitle>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.alttitle>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AlttitleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.alttitle>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3AlttitleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiQueryKey() {
  return ['api', '/api'] as const
}

export function getApiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.get>>['error'], null>,
>(options?: Parameters<typeof client.api.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiQueryKey>
  >({
    queryKey: getApiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApi<
  TData = Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApi<
  TData = Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLoginSsoQueryKey(options?: Parameters<typeof client.login.sso.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['login', '/login/sso', keyArgs] as const
}

export function getLoginSsoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.login.sso.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.login.sso.get>>['error'], null>,
>(options?: Parameters<typeof client.login.sso.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.login.sso.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLoginSsoQueryKey>
  >({
    queryKey: getLoginSsoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.login.sso.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLoginSso<
  TData = Extract<Awaited<ReturnType<typeof client.login.sso.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.login.sso.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.login.sso.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLoginSsoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.login.sso.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLoginSsoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLoginSso<
  TData = Extract<Awaited<ReturnType<typeof client.login.sso.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.login.sso.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.login.sso.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLoginSsoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.login.sso.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLoginSsoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLoginQueryKey() {
  return ['login', '/login'] as const
}

export function getLoginQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.login.get>>['error'], null>,
>(options?: Parameters<typeof client.login.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLoginQueryKey>
  >({
    queryKey: getLoginQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.login.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLogin<
  TData = Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.login.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.login.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLoginQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogin<
  TData = Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.login.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.login.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLoginQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostLoginMutationKey() {
  return ['login', '/login', 'POST'] as const
}

export function getPostLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.login.post>[0]
      options?: Parameters<typeof client.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.login.post>[0]
          options?: Parameters<typeof client.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLogoutQueryKey() {
  return ['logout', '/logout'] as const
}

export function getLogoutQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logout.get>>['error'], null>,
>(options?: Parameters<typeof client.logout.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogoutQueryKey>
  >({
    queryKey: getLogoutQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logout.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLogout<
  TData = Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logout.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogoutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logout.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLogoutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogout<
  TData = Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logout.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogoutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logout.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLogoutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3AutotaggingQueryKey() {
  return ['api', '/api/v3/autotagging'] as const
}

export function getApiV3AutotaggingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.autotagging.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.autotagging.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.autotagging.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.autotagging.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3AutotaggingQueryKey>
  >({
    queryKey: getApiV3AutotaggingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.autotagging.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Autotagging<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.autotagging.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.autotagging.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.autotagging.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AutotaggingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.autotagging.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3AutotaggingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Autotagging<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.autotagging.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.autotagging.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.autotagging.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AutotaggingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.autotagging.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3AutotaggingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3AutotaggingMutationKey() {
  return ['api', '/api/v3/autotagging', 'POST'] as const
}

export function getPostApiV3AutotaggingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.autotagging.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.autotagging.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.autotagging.post>[0]
      options?: Parameters<typeof client.api.v3.autotagging.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AutotaggingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.autotagging.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Autotagging<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.autotagging.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.autotagging.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.autotagging.post>[0]
          options?: Parameters<typeof client.api.v3.autotagging.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3AutotaggingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3AutotaggingIdQueryKey(
  params: Parameters<typeof client.api.v3.autotagging>[0],
) {
  return ['api', '/api/v3/autotagging/{id}', params] as const
}

export function getApiV3AutotaggingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.autotagging>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.autotagging>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3AutotaggingIdQueryKey>
  >({
    queryKey: getApiV3AutotaggingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .autotagging(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3AutotaggingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.autotagging>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AutotaggingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.autotagging>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3AutotaggingIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3AutotaggingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.autotagging>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AutotaggingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.autotagging>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3AutotaggingIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV3AutotaggingIdMutationKey() {
  return ['api', '/api/v3/autotagging/{id}', 'PUT'] as const
}

export function getPutApiV3AutotaggingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.autotagging>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.autotagging>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.autotagging>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3AutotaggingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.autotagging(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3AutotaggingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.autotagging>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.autotagging>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.autotagging>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3AutotaggingIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3AutotaggingIdMutationKey() {
  return ['api', '/api/v3/autotagging/{id}', 'DELETE'] as const
}

export function getDeleteApiV3AutotaggingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.autotagging>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.autotagging>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.autotagging>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AutotaggingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.autotagging(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3AutotaggingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.autotagging>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.autotagging>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.autotagging>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.autotagging>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3AutotaggingIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3AutotaggingSchemaQueryKey() {
  return ['api', '/api/v3/autotagging/schema'] as const
}

export function getApiV3AutotaggingSchemaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.autotagging.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.autotagging.schema.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.autotagging.schema.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.autotagging.schema.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3AutotaggingSchemaQueryKey>
  >({
    queryKey: getApiV3AutotaggingSchemaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.autotagging.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3AutotaggingSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.autotagging.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.autotagging.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.autotagging.schema.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AutotaggingSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.autotagging.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3AutotaggingSchemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3AutotaggingSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.autotagging.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.autotagging.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.autotagging.schema.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AutotaggingSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.autotagging.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3AutotaggingSchemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3SystemBackupQueryKey() {
  return ['api', '/api/v3/system/backup'] as const
}

export function getApiV3SystemBackupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.system.backup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.backup.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.system.backup.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.system.backup.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3SystemBackupQueryKey>
  >({
    queryKey: getApiV3SystemBackupQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.system.backup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3SystemBackup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.system.backup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.backup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.system.backup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3SystemBackupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.system.backup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3SystemBackupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3SystemBackup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.system.backup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.backup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.system.backup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3SystemBackupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.system.backup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3SystemBackupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiV3SystemBackupIdMutationKey() {
  return ['api', '/api/v3/system/backup/{id}', 'DELETE'] as const
}

export function getDeleteApiV3SystemBackupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.system.backup>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.system.backup>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.system.backup>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.system.backup>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.system.backup>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3SystemBackupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.system.backup(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3SystemBackupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.system.backup>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.system.backup>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.system.backup>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.system.backup>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.system.backup>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3SystemBackupIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV3SystemBackupRestoreIdMutationKey() {
  return ['api', '/api/v3/system/backup/restore/{id}', 'POST'] as const
}

export function getPostApiV3SystemBackupRestoreIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.system.backup.restore>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.system.backup.restore>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.system.backup.restore>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.system.backup.restore>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.system.backup.restore>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3SystemBackupRestoreIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.system.backup.restore(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3SystemBackupRestoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.system.backup.restore>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.system.backup.restore>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.system.backup.restore>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.system.backup.restore>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.system.backup.restore>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3SystemBackupRestoreIdMutationOptions<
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

export function getPostApiV3SystemBackupRestoreUploadMutationKey() {
  return ['api', '/api/v3/system/backup/restore/upload', 'POST'] as const
}

export function getPostApiV3SystemBackupRestoreUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.system.backup.restore.upload.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.system.backup.restore.upload.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.system.backup.restore.upload.post>[0]
      options?: Parameters<typeof client.api.v3.system.backup.restore.upload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3SystemBackupRestoreUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.system.backup.restore.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3SystemBackupRestoreUpload<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.system.backup.restore.upload.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.system.backup.restore.upload.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v3.system.backup.restore.upload.post>[0]
          options?: Parameters<typeof client.api.v3.system.backup.restore.upload.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3SystemBackupRestoreUploadMutationOptions<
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

export function getApiV3BlocklistQueryKey(
  options?: Parameters<typeof client.api.v3.blocklist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/blocklist', keyArgs] as const
}

export function getApiV3BlocklistQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.blocklist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.blocklist.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.blocklist.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.blocklist.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3BlocklistQueryKey>
  >({
    queryKey: getApiV3BlocklistQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.blocklist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Blocklist<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.blocklist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.blocklist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.blocklist.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3BlocklistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.blocklist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3BlocklistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Blocklist<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.blocklist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.blocklist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.blocklist.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3BlocklistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.blocklist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3BlocklistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3BlocklistMovieQueryKey(
  options?: Parameters<typeof client.api.v3.blocklist.movie.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/blocklist/movie', keyArgs] as const
}

export function getApiV3BlocklistMovieQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.blocklist.movie.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.blocklist.movie.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.blocklist.movie.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.blocklist.movie.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3BlocklistMovieQueryKey>
  >({
    queryKey: getApiV3BlocklistMovieQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.blocklist.movie.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3BlocklistMovie<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.blocklist.movie.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.blocklist.movie.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.blocklist.movie.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3BlocklistMovieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.blocklist.movie.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3BlocklistMovieQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3BlocklistMovie<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.blocklist.movie.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.blocklist.movie.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.blocklist.movie.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3BlocklistMovieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.blocklist.movie.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3BlocklistMovieQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiV3BlocklistIdMutationKey() {
  return ['api', '/api/v3/blocklist/{id}', 'DELETE'] as const
}

export function getDeleteApiV3BlocklistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.blocklist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.blocklist>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.blocklist>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.blocklist>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.blocklist>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3BlocklistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.blocklist(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3BlocklistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.blocklist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.blocklist>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.blocklist>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.blocklist>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.blocklist>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3BlocklistIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3BlocklistBulkMutationKey() {
  return ['api', '/api/v3/blocklist/bulk', 'DELETE'] as const
}

export function getDeleteApiV3BlocklistBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.blocklist.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.blocklist.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.blocklist.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.blocklist.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3BlocklistBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.blocklist.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3BlocklistBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.blocklist.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.blocklist.bulk.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.blocklist.bulk.delete>[0]
          options?: Parameters<typeof client.api.v3.blocklist.bulk.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3BlocklistBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3CalendarQueryKey(
  options?: Parameters<typeof client.api.v3.calendar.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/calendar', keyArgs] as const
}

export function getApiV3CalendarQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.calendar.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.calendar.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.calendar.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3CalendarQueryKey>
  >({
    queryKey: getApiV3CalendarQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.calendar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Calendar<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.calendar.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.calendar.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CalendarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3CalendarQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Calendar<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.calendar.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.calendar.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CalendarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3CalendarQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFeedV3CalendarRadarrIcsQueryKey(
  options?: Parameters<(typeof client.feed.v3.calendar)['radarr.ics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['feed', '/feed/v3/calendar/radarr.ics', keyArgs] as const
}

export function getFeedV3CalendarRadarrIcsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.feed.v3.calendar)['radarr.ics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.feed.v3.calendar)['radarr.ics']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.feed.v3.calendar)['radarr.ics']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.feed.v3.calendar)['radarr.ics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFeedV3CalendarRadarrIcsQueryKey>
  >({
    queryKey: getFeedV3CalendarRadarrIcsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.feed.v3.calendar['radarr.ics'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFeedV3CalendarRadarrIcs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.feed.v3.calendar)['radarr.ics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.feed.v3.calendar)['radarr.ics']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.feed.v3.calendar)['radarr.ics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFeedV3CalendarRadarrIcsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.feed.v3.calendar)['radarr.ics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFeedV3CalendarRadarrIcsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFeedV3CalendarRadarrIcs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.feed.v3.calendar)['radarr.ics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.feed.v3.calendar)['radarr.ics']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.feed.v3.calendar)['radarr.ics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFeedV3CalendarRadarrIcsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.feed.v3.calendar)['radarr.ics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFeedV3CalendarRadarrIcsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3CollectionQueryKey(
  options?: Parameters<typeof client.api.v3.collection.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/collection', keyArgs] as const
}

export function getApiV3CollectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.collection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.collection.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.collection.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.collection.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3CollectionQueryKey>
  >({
    queryKey: getApiV3CollectionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.collection.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Collection<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.collection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.collection.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.collection.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.collection.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3CollectionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Collection<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.collection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.collection.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.collection.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.collection.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3CollectionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV3CollectionMutationKey() {
  return ['api', '/api/v3/collection', 'PUT'] as const
}

export function getPutApiV3CollectionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.collection.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.collection.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.collection.put>[0]
      options?: Parameters<typeof client.api.v3.collection.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3CollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.collection.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3Collection<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.collection.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.collection.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.collection.put>[0]
          options?: Parameters<typeof client.api.v3.collection.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3CollectionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3CollectionIdQueryKey(
  params: Parameters<typeof client.api.v3.collection>[0],
) {
  return ['api', '/api/v3/collection/{id}', params] as const
}

export function getApiV3CollectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.collection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.collection>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.collection>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.collection>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.collection>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3CollectionIdQueryKey>
  >({
    queryKey: getApiV3CollectionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .collection(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3CollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.collection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.collection>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.collection>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.collection>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.collection>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3CollectionIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3CollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.collection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.collection>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.collection>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.collection>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.collection>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3CollectionIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV3CollectionIdMutationKey() {
  return ['api', '/api/v3/collection/{id}', 'PUT'] as const
}

export function getPutApiV3CollectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.collection>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.collection>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.collection>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.collection>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.collection>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3CollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.collection(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3CollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.collection>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.collection>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.collection>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.collection>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.collection>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3CollectionIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3CommandQueryKey() {
  return ['api', '/api/v3/command'] as const
}

export function getApiV3CommandQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.command.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.command.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.command.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.command.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3CommandQueryKey>
  >({
    queryKey: getApiV3CommandQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.command.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Command<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.command.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.command.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.command.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CommandQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.command.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3CommandQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Command<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.command.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.command.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.command.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CommandQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.command.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3CommandQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3CommandMutationKey() {
  return ['api', '/api/v3/command', 'POST'] as const
}

export function getPostApiV3CommandMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.command.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.command.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.command.post>[0]
      options?: Parameters<typeof client.api.v3.command.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3CommandMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.command.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Command<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.command.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.command.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.command.post>[0]
          options?: Parameters<typeof client.api.v3.command.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3CommandMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3CommandIdQueryKey(params: Parameters<typeof client.api.v3.command>[0]) {
  return ['api', '/api/v3/command/{id}', params] as const
}

export function getApiV3CommandIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.command>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.command>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3CommandIdQueryKey>
  >({
    queryKey: getApiV3CommandIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .command(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3CommandId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.command>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CommandIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.command>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3CommandIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3CommandId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.command>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CommandIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.command>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3CommandIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiV3CommandIdMutationKey() {
  return ['api', '/api/v3/command/{id}', 'DELETE'] as const
}

export function getDeleteApiV3CommandIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.command>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.command>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.command>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3CommandIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.command(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3CommandId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.command>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.command>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.command>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.command>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3CommandIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3CreditQueryKey(options?: Parameters<typeof client.api.v3.credit.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/credit', keyArgs] as const
}

export function getApiV3CreditQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.credit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.credit.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.credit.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.credit.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3CreditQueryKey>
  >({
    queryKey: getApiV3CreditQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.credit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Credit<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.credit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.credit.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.credit.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CreditQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.credit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3CreditQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Credit<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.credit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.credit.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.credit.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CreditQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.credit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3CreditQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3CreditIdQueryKey(params: Parameters<typeof client.api.v3.credit>[0]) {
  return ['api', '/api/v3/credit/{id}', params] as const
}

export function getApiV3CreditIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.credit>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.credit>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.credit>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.credit>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.credit>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3CreditIdQueryKey>
  >({
    queryKey: getApiV3CreditIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .credit(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3CreditId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.credit>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.credit>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.credit>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.credit>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CreditIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.credit>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3CreditIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3CreditId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.credit>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.credit>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.credit>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.credit>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CreditIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.credit>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3CreditIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3CustomfilterQueryKey() {
  return ['api', '/api/v3/customfilter'] as const
}

export function getApiV3CustomfilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.customfilter.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customfilter.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.customfilter.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.customfilter.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3CustomfilterQueryKey>
  >({
    queryKey: getApiV3CustomfilterQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.customfilter.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Customfilter<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.customfilter.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customfilter.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.customfilter.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CustomfilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.customfilter.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3CustomfilterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Customfilter<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.customfilter.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customfilter.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.customfilter.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CustomfilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.customfilter.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3CustomfilterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3CustomfilterMutationKey() {
  return ['api', '/api/v3/customfilter', 'POST'] as const
}

export function getPostApiV3CustomfilterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customfilter.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.customfilter.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.customfilter.post>[0]
      options?: Parameters<typeof client.api.v3.customfilter.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3CustomfilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.customfilter.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Customfilter<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customfilter.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.customfilter.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.customfilter.post>[0]
          options?: Parameters<typeof client.api.v3.customfilter.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3CustomfilterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3CustomfilterIdQueryKey(
  params: Parameters<typeof client.api.v3.customfilter>[0],
) {
  return ['api', '/api/v3/customfilter/{id}', params] as const
}

export function getApiV3CustomfilterIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.customfilter>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.customfilter>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3CustomfilterIdQueryKey>
  >({
    queryKey: getApiV3CustomfilterIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .customfilter(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3CustomfilterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.customfilter>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CustomfilterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.customfilter>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV3CustomfilterIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV3CustomfilterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.customfilter>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CustomfilterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.customfilter>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV3CustomfilterIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV3CustomfilterIdMutationKey() {
  return ['api', '/api/v3/customfilter/{id}', 'PUT'] as const
}

export function getPutApiV3CustomfilterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.customfilter>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.customfilter>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.customfilter>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3CustomfilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.customfilter(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3CustomfilterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.customfilter>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.customfilter>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.customfilter>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3CustomfilterIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3CustomfilterIdMutationKey() {
  return ['api', '/api/v3/customfilter/{id}', 'DELETE'] as const
}

export function getDeleteApiV3CustomfilterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.customfilter>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.customfilter>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.customfilter>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3CustomfilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.customfilter(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3CustomfilterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.customfilter>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.customfilter>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.customfilter>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.customfilter>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3CustomfilterIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3CustomformatQueryKey() {
  return ['api', '/api/v3/customformat'] as const
}

export function getApiV3CustomformatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.customformat.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customformat.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.customformat.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.customformat.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3CustomformatQueryKey>
  >({
    queryKey: getApiV3CustomformatQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.customformat.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Customformat<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.customformat.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customformat.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.customformat.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CustomformatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.customformat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3CustomformatQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Customformat<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.customformat.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customformat.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.customformat.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CustomformatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.customformat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3CustomformatQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3CustomformatMutationKey() {
  return ['api', '/api/v3/customformat', 'POST'] as const
}

export function getPostApiV3CustomformatMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customformat.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.customformat.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.customformat.post>[0]
      options?: Parameters<typeof client.api.v3.customformat.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3CustomformatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.customformat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Customformat<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customformat.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.customformat.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.customformat.post>[0]
          options?: Parameters<typeof client.api.v3.customformat.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3CustomformatMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3CustomformatIdQueryKey(
  params: Parameters<typeof client.api.v3.customformat>[0],
) {
  return ['api', '/api/v3/customformat/{id}', params] as const
}

export function getApiV3CustomformatIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.customformat>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.customformat>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3CustomformatIdQueryKey>
  >({
    queryKey: getApiV3CustomformatIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .customformat(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3CustomformatId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.customformat>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CustomformatIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.customformat>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV3CustomformatIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV3CustomformatId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.customformat>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CustomformatIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.customformat>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV3CustomformatIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV3CustomformatIdMutationKey() {
  return ['api', '/api/v3/customformat/{id}', 'PUT'] as const
}

export function getPutApiV3CustomformatIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.customformat>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.customformat>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.customformat>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3CustomformatIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.customformat(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3CustomformatId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.customformat>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.customformat>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.customformat>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3CustomformatIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3CustomformatIdMutationKey() {
  return ['api', '/api/v3/customformat/{id}', 'DELETE'] as const
}

export function getDeleteApiV3CustomformatIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.customformat>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.customformat>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.customformat>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3CustomformatIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.customformat(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3CustomformatId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.customformat>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.customformat>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.customformat>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.customformat>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3CustomformatIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiV3CustomformatBulkMutationKey() {
  return ['api', '/api/v3/customformat/bulk', 'PUT'] as const
}

export function getPutApiV3CustomformatBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customformat.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.customformat.bulk.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.customformat.bulk.put>[0]
      options?: Parameters<typeof client.api.v3.customformat.bulk.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3CustomformatBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.customformat.bulk.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3CustomformatBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.customformat.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.customformat.bulk.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.customformat.bulk.put>[0]
          options?: Parameters<typeof client.api.v3.customformat.bulk.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3CustomformatBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3CustomformatBulkMutationKey() {
  return ['api', '/api/v3/customformat/bulk', 'DELETE'] as const
}

export function getDeleteApiV3CustomformatBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.customformat.bulk.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.customformat.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.customformat.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.customformat.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3CustomformatBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.customformat.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3CustomformatBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.customformat.bulk.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.customformat.bulk.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.customformat.bulk.delete>[0]
          options?: Parameters<typeof client.api.v3.customformat.bulk.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3CustomformatBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3CustomformatSchemaQueryKey() {
  return ['api', '/api/v3/customformat/schema'] as const
}

export function getApiV3CustomformatSchemaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.customformat.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.customformat.schema.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v3.customformat.schema.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.customformat.schema.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3CustomformatSchemaQueryKey>
  >({
    queryKey: getApiV3CustomformatSchemaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.customformat.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3CustomformatSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.customformat.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.customformat.schema.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.customformat.schema.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CustomformatSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.customformat.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3CustomformatSchemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3CustomformatSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.customformat.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.customformat.schema.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.customformat.schema.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3CustomformatSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.customformat.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3CustomformatSchemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3WantedCutoffQueryKey(
  options?: Parameters<typeof client.api.v3.wanted.cutoff.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/wanted/cutoff', keyArgs] as const
}

export function getApiV3WantedCutoffQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.wanted.cutoff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.wanted.cutoff.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.wanted.cutoff.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.wanted.cutoff.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3WantedCutoffQueryKey>
  >({
    queryKey: getApiV3WantedCutoffQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.wanted.cutoff.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3WantedCutoff<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.wanted.cutoff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.wanted.cutoff.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.wanted.cutoff.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3WantedCutoffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.wanted.cutoff.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3WantedCutoffQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3WantedCutoff<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.wanted.cutoff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.wanted.cutoff.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.wanted.cutoff.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3WantedCutoffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.wanted.cutoff.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3WantedCutoffQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3DelayprofileQueryKey() {
  return ['api', '/api/v3/delayprofile'] as const
}

export function getApiV3DelayprofileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.delayprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.delayprofile.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.delayprofile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.delayprofile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3DelayprofileQueryKey>
  >({
    queryKey: getApiV3DelayprofileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.delayprofile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Delayprofile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.delayprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.delayprofile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.delayprofile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3DelayprofileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.delayprofile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3DelayprofileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Delayprofile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.delayprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.delayprofile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.delayprofile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3DelayprofileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.delayprofile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3DelayprofileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3DelayprofileMutationKey() {
  return ['api', '/api/v3/delayprofile', 'POST'] as const
}

export function getPostApiV3DelayprofileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.delayprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.delayprofile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.delayprofile.post>[0]
      options?: Parameters<typeof client.api.v3.delayprofile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3DelayprofileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.delayprofile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Delayprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.delayprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.delayprofile.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.delayprofile.post>[0]
          options?: Parameters<typeof client.api.v3.delayprofile.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3DelayprofileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3DelayprofileIdQueryKey(
  params: Parameters<typeof client.api.v3.delayprofile>[0],
) {
  return ['api', '/api/v3/delayprofile/{id}', params] as const
}

export function getApiV3DelayprofileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.delayprofile>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3DelayprofileIdQueryKey>
  >({
    queryKey: getApiV3DelayprofileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .delayprofile(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3DelayprofileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.delayprofile>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3DelayprofileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV3DelayprofileIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV3DelayprofileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.delayprofile>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3DelayprofileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV3DelayprofileIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV3DelayprofileIdMutationKey() {
  return ['api', '/api/v3/delayprofile/{id}', 'PUT'] as const
}

export function getPutApiV3DelayprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.delayprofile>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.delayprofile>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3DelayprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.delayprofile(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3DelayprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.delayprofile>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.delayprofile>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3DelayprofileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3DelayprofileIdMutationKey() {
  return ['api', '/api/v3/delayprofile/{id}', 'DELETE'] as const
}

export function getDeleteApiV3DelayprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.delayprofile>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3DelayprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.delayprofile(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3DelayprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.delayprofile>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.delayprofile>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3DelayprofileIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiV3DelayprofileReorderIdMutationKey() {
  return ['api', '/api/v3/delayprofile/reorder/{id}', 'PUT'] as const
}

export function getPutApiV3DelayprofileReorderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.delayprofile.reorder>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3DelayprofileReorderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.delayprofile.reorder(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3DelayprofileReorderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.delayprofile.reorder>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.delayprofile.reorder>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3DelayprofileReorderIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3DiskspaceQueryKey() {
  return ['api', '/api/v3/diskspace'] as const
}

export function getApiV3DiskspaceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.diskspace.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.diskspace.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.diskspace.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.diskspace.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3DiskspaceQueryKey>
  >({
    queryKey: getApiV3DiskspaceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.diskspace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Diskspace<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.diskspace.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.diskspace.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.diskspace.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3DiskspaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.diskspace.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3DiskspaceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Diskspace<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.diskspace.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.diskspace.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.diskspace.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3DiskspaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.diskspace.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3DiskspaceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3DownloadclientQueryKey() {
  return ['api', '/api/v3/downloadclient'] as const
}

export function getApiV3DownloadclientQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.downloadclient.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.downloadclient.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.downloadclient.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3DownloadclientQueryKey>
  >({
    queryKey: getApiV3DownloadclientQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.downloadclient.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Downloadclient<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.downloadclient.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.downloadclient.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3DownloadclientQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.downloadclient.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3DownloadclientQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Downloadclient<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.downloadclient.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.downloadclient.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3DownloadclientQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.downloadclient.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3DownloadclientQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3DownloadclientMutationKey() {
  return ['api', '/api/v3/downloadclient', 'POST'] as const
}

export function getPostApiV3DownloadclientMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.downloadclient.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.downloadclient.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.downloadclient.post>[0]
      options?: Parameters<typeof client.api.v3.downloadclient.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3DownloadclientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.downloadclient.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Downloadclient<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.downloadclient.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.downloadclient.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.downloadclient.post>[0]
          options?: Parameters<typeof client.api.v3.downloadclient.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3DownloadclientMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3DownloadclientIdQueryKey(
  params: Parameters<typeof client.api.v3.downloadclient>[0],
) {
  return ['api', '/api/v3/downloadclient/{id}', params] as const
}

export function getApiV3DownloadclientIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.downloadclient>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3DownloadclientIdQueryKey>
  >({
    queryKey: getApiV3DownloadclientIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .downloadclient(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3DownloadclientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.downloadclient>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3DownloadclientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV3DownloadclientIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV3DownloadclientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.downloadclient>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3DownloadclientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV3DownloadclientIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV3DownloadclientIdMutationKey() {
  return ['api', '/api/v3/downloadclient/{id}', 'PUT'] as const
}

export function getPutApiV3DownloadclientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.downloadclient>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.downloadclient>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3DownloadclientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.downloadclient(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3DownloadclientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.downloadclient>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.downloadclient>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3DownloadclientIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV3DownloadclientIdMutationKey() {
  return ['api', '/api/v3/downloadclient/{id}', 'DELETE'] as const
}

export function getDeleteApiV3DownloadclientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.downloadclient>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3DownloadclientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.downloadclient(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3DownloadclientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.downloadclient>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.downloadclient>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3DownloadclientIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiV3DownloadclientBulkMutationKey() {
  return ['api', '/api/v3/downloadclient/bulk', 'PUT'] as const
}

export function getPutApiV3DownloadclientBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.bulk.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.downloadclient.bulk.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.downloadclient.bulk.put>[0]
      options?: Parameters<typeof client.api.v3.downloadclient.bulk.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3DownloadclientBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.downloadclient.bulk.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3DownloadclientBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.bulk.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.downloadclient.bulk.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.downloadclient.bulk.put>[0]
          options?: Parameters<typeof client.api.v3.downloadclient.bulk.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3DownloadclientBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3DownloadclientBulkMutationKey() {
  return ['api', '/api/v3/downloadclient/bulk', 'DELETE'] as const
}

export function getDeleteApiV3DownloadclientBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.bulk.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.downloadclient.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.downloadclient.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.downloadclient.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3DownloadclientBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.downloadclient.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3DownloadclientBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.bulk.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.downloadclient.bulk.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.downloadclient.bulk.delete>[0]
          options?: Parameters<typeof client.api.v3.downloadclient.bulk.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3DownloadclientBulkMutationOptions<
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

export function getApiV3DownloadclientSchemaQueryKey() {
  return ['api', '/api/v3/downloadclient/schema'] as const
}

export function getApiV3DownloadclientSchemaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.schema.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v3.downloadclient.schema.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.downloadclient.schema.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3DownloadclientSchemaQueryKey>
  >({
    queryKey: getApiV3DownloadclientSchemaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.downloadclient.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3DownloadclientSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.schema.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.downloadclient.schema.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3DownloadclientSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.downloadclient.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3DownloadclientSchemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3DownloadclientSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.schema.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.downloadclient.schema.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3DownloadclientSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.downloadclient.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3DownloadclientSchemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3DownloadclientTestMutationKey() {
  return ['api', '/api/v3/downloadclient/test', 'POST'] as const
}

export function getPostApiV3DownloadclientTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.downloadclient.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.downloadclient.test.post>[0]
      options?: Parameters<typeof client.api.v3.downloadclient.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3DownloadclientTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.downloadclient.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3DownloadclientTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.downloadclient.test.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.downloadclient.test.post>[0]
          options?: Parameters<typeof client.api.v3.downloadclient.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3DownloadclientTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3DownloadclientTestallMutationKey() {
  return ['api', '/api/v3/downloadclient/testall', 'POST'] as const
}

export function getPostApiV3DownloadclientTestallMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.downloadclient.testall.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.downloadclient.testall.post>[0]
      options?: Parameters<typeof client.api.v3.downloadclient.testall.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3DownloadclientTestallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.downloadclient.testall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3DownloadclientTestall<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.downloadclient.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.downloadclient.testall.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v3.downloadclient.testall.post>[0]
          options?: Parameters<typeof client.api.v3.downloadclient.testall.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3DownloadclientTestallMutationOptions<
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

export function getPostApiV3DownloadclientActionNameMutationKey() {
  return ['api', '/api/v3/downloadclient/action/{name}', 'POST'] as const
}

export function getPostApiV3DownloadclientActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.downloadclient.action>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient.action>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.downloadclient.action>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.downloadclient.action>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3DownloadclientActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.downloadclient.action(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3DownloadclientActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.downloadclient.action>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.downloadclient.action>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.downloadclient.action>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.downloadclient.action>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3DownloadclientActionNameMutationOptions<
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

export function getApiV3ConfigDownloadclientQueryKey() {
  return ['api', '/api/v3/config/downloadclient'] as const
}

export function getApiV3ConfigDownloadclientQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.downloadclient.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.config.downloadclient.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v3.config.downloadclient.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.config.downloadclient.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ConfigDownloadclientQueryKey>
  >({
    queryKey: getApiV3ConfigDownloadclientQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.config.downloadclient.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ConfigDownloadclient<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.downloadclient.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.config.downloadclient.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.config.downloadclient.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigDownloadclientQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.downloadclient.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ConfigDownloadclientQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3ConfigDownloadclient<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.downloadclient.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.config.downloadclient.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.config.downloadclient.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigDownloadclientQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.downloadclient.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ConfigDownloadclientQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3ConfigDownloadclientIdQueryKey(
  params: Parameters<typeof client.api.v3.config.downloadclient>[0],
) {
  return ['api', '/api/v3/config/downloadclient/{id}', params] as const
}

export function getApiV3ConfigDownloadclientIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.downloadclient>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.config.downloadclient>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ConfigDownloadclientIdQueryKey>
  >({
    queryKey: getApiV3ConfigDownloadclientIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.config
        .downloadclient(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ConfigDownloadclientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.downloadclient>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigDownloadclientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.downloadclient>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV3ConfigDownloadclientIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV3ConfigDownloadclientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.downloadclient>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigDownloadclientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.downloadclient>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV3ConfigDownloadclientIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV3ConfigDownloadclientIdMutationKey() {
  return ['api', '/api/v3/config/downloadclient/{id}', 'PUT'] as const
}

export function getPutApiV3ConfigDownloadclientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.config.downloadclient>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.config.downloadclient>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.config.downloadclient>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ConfigDownloadclientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.config.downloadclient(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ConfigDownloadclientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.config.downloadclient>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.downloadclient>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.config.downloadclient>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.config.downloadclient>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ConfigDownloadclientIdMutationOptions<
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

export function getApiV3ExtrafileQueryKey(
  options?: Parameters<typeof client.api.v3.extrafile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/extrafile', keyArgs] as const
}

export function getApiV3ExtrafileQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.extrafile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.extrafile.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.extrafile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.extrafile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ExtrafileQueryKey>
  >({
    queryKey: getApiV3ExtrafileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.extrafile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Extrafile<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.extrafile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.extrafile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.extrafile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ExtrafileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.extrafile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ExtrafileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Extrafile<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.extrafile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.extrafile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.extrafile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ExtrafileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.extrafile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ExtrafileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3FilesystemQueryKey(
  options?: Parameters<typeof client.api.v3.filesystem.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/filesystem', keyArgs] as const
}

export function getApiV3FilesystemQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.filesystem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.filesystem.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.filesystem.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.filesystem.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3FilesystemQueryKey>
  >({
    queryKey: getApiV3FilesystemQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.filesystem.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Filesystem<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.filesystem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.filesystem.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.filesystem.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3FilesystemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.filesystem.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3FilesystemQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Filesystem<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.filesystem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.filesystem.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.filesystem.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3FilesystemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.filesystem.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3FilesystemQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3FilesystemTypeQueryKey(
  options?: Parameters<typeof client.api.v3.filesystem.type.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/filesystem/type', keyArgs] as const
}

export function getApiV3FilesystemTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.filesystem.type.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.filesystem.type.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.filesystem.type.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.filesystem.type.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3FilesystemTypeQueryKey>
  >({
    queryKey: getApiV3FilesystemTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.filesystem.type.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3FilesystemType<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.filesystem.type.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.filesystem.type.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.filesystem.type.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3FilesystemTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.filesystem.type.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3FilesystemTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3FilesystemType<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.filesystem.type.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.filesystem.type.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.filesystem.type.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3FilesystemTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.filesystem.type.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3FilesystemTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3FilesystemMediafilesQueryKey(
  options?: Parameters<typeof client.api.v3.filesystem.mediafiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/filesystem/mediafiles', keyArgs] as const
}

export function getApiV3FilesystemMediafilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.filesystem.mediafiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.filesystem.mediafiles.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v3.filesystem.mediafiles.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.filesystem.mediafiles.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3FilesystemMediafilesQueryKey>
  >({
    queryKey: getApiV3FilesystemMediafilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.filesystem.mediafiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3FilesystemMediafiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.filesystem.mediafiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.filesystem.mediafiles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.filesystem.mediafiles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3FilesystemMediafilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.filesystem.mediafiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3FilesystemMediafilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3FilesystemMediafiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.filesystem.mediafiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.filesystem.mediafiles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.filesystem.mediafiles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3FilesystemMediafilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.filesystem.mediafiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3FilesystemMediafilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3HealthQueryKey() {
  return ['api', '/api/v3/health'] as const
}

export function getApiV3HealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.health.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3HealthQueryKey>
  >({
    queryKey: getApiV3HealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Health<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3HealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3HealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Health<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3HealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3HealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3HistoryQueryKey(options?: Parameters<typeof client.api.v3.history.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/history', keyArgs] as const
}

export function getApiV3HistoryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.history.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.history.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.history.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3HistoryQueryKey>
  >({
    queryKey: getApiV3HistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3History<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.history.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.history.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3HistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3HistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3History<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.history.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.history.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3HistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3HistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3HistorySinceQueryKey(
  options?: Parameters<typeof client.api.v3.history.since.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/history/since', keyArgs] as const
}

export function getApiV3HistorySinceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.history.since.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.history.since.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.history.since.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.history.since.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3HistorySinceQueryKey>
  >({
    queryKey: getApiV3HistorySinceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.history.since.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3HistorySince<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.history.since.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.history.since.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.history.since.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3HistorySinceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.history.since.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3HistorySinceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3HistorySince<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.history.since.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.history.since.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.history.since.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3HistorySinceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.history.since.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3HistorySinceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3HistoryMovieQueryKey(
  options?: Parameters<typeof client.api.v3.history.movie.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/history/movie', keyArgs] as const
}

export function getApiV3HistoryMovieQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.history.movie.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.history.movie.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.history.movie.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.history.movie.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3HistoryMovieQueryKey>
  >({
    queryKey: getApiV3HistoryMovieQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.history.movie.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3HistoryMovie<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.history.movie.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.history.movie.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.history.movie.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3HistoryMovieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.history.movie.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3HistoryMovieQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3HistoryMovie<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.history.movie.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.history.movie.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.history.movie.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3HistoryMovieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.history.movie.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3HistoryMovieQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3HistoryFailedIdMutationKey() {
  return ['api', '/api/v3/history/failed/{id}', 'POST'] as const
}

export function getPostApiV3HistoryFailedIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.history.failed>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.history.failed>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.history.failed>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.history.failed>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.history.failed>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3HistoryFailedIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.history.failed(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3HistoryFailedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.history.failed>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.history.failed>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.history.failed>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.history.failed>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.history.failed>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3HistoryFailedIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3ConfigHostQueryKey() {
  return ['api', '/api/v3/config/host'] as const
}

export function getApiV3ConfigHostQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.host.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.host.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.config.host.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.config.host.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ConfigHostQueryKey>
  >({
    queryKey: getApiV3ConfigHostQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.config.host.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ConfigHost<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.host.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.host.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.config.host.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigHostQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.host.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ConfigHostQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3ConfigHost<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.host.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.host.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.config.host.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigHostQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.host.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ConfigHostQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3ConfigHostIdQueryKey(
  params: Parameters<typeof client.api.v3.config.host>[0],
) {
  return ['api', '/api/v3/config/host/{id}', params] as const
}

export function getApiV3ConfigHostIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.host>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.config.host>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ConfigHostIdQueryKey>
  >({
    queryKey: getApiV3ConfigHostIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.config
        .host(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ConfigHostId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.host>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigHostIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.host>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ConfigHostIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3ConfigHostId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.host>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigHostIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.host>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ConfigHostIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV3ConfigHostIdMutationKey() {
  return ['api', '/api/v3/config/host/{id}', 'PUT'] as const
}

export function getPutApiV3ConfigHostIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.config.host>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.config.host>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.config.host>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ConfigHostIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.config.host(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ConfigHostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.config.host>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.host>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.config.host>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.config.host>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ConfigHostIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3ImportlistQueryKey() {
  return ['api', '/api/v3/importlist'] as const
}

export function getApiV3ImportlistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.importlist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.importlist.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.importlist.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ImportlistQueryKey>
  >({
    queryKey: getApiV3ImportlistQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.importlist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Importlist<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.importlist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.importlist.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ImportlistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.importlist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ImportlistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Importlist<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.importlist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.importlist.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ImportlistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.importlist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ImportlistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3ImportlistMutationKey() {
  return ['api', '/api/v3/importlist', 'POST'] as const
}

export function getPostApiV3ImportlistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.importlist.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.importlist.post>[0]
      options?: Parameters<typeof client.api.v3.importlist.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3ImportlistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.importlist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Importlist<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.importlist.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.importlist.post>[0]
          options?: Parameters<typeof client.api.v3.importlist.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3ImportlistMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3ImportlistIdQueryKey(
  params: Parameters<typeof client.api.v3.importlist>[0],
) {
  return ['api', '/api/v3/importlist/{id}', params] as const
}

export function getApiV3ImportlistIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.importlist>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.importlist>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ImportlistIdQueryKey>
  >({
    queryKey: getApiV3ImportlistIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .importlist(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ImportlistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.importlist>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ImportlistIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.importlist>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ImportlistIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3ImportlistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.importlist>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ImportlistIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.importlist>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ImportlistIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV3ImportlistIdMutationKey() {
  return ['api', '/api/v3/importlist/{id}', 'PUT'] as const
}

export function getPutApiV3ImportlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.importlist>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.importlist>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.importlist>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ImportlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.importlist(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ImportlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.importlist>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.importlist>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.importlist>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ImportlistIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3ImportlistIdMutationKey() {
  return ['api', '/api/v3/importlist/{id}', 'DELETE'] as const
}

export function getDeleteApiV3ImportlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.importlist>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.importlist>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.importlist>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3ImportlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.importlist(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3ImportlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.importlist>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.importlist>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.importlist>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3ImportlistIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiV3ImportlistBulkMutationKey() {
  return ['api', '/api/v3/importlist/bulk', 'PUT'] as const
}

export function getPutApiV3ImportlistBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.importlist.bulk.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.importlist.bulk.put>[0]
      options?: Parameters<typeof client.api.v3.importlist.bulk.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ImportlistBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.importlist.bulk.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ImportlistBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.importlist.bulk.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.importlist.bulk.put>[0]
          options?: Parameters<typeof client.api.v3.importlist.bulk.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ImportlistBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3ImportlistBulkMutationKey() {
  return ['api', '/api/v3/importlist/bulk', 'DELETE'] as const
}

export function getDeleteApiV3ImportlistBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.importlist.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.importlist.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.importlist.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3ImportlistBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.importlist.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3ImportlistBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.importlist.bulk.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.importlist.bulk.delete>[0]
          options?: Parameters<typeof client.api.v3.importlist.bulk.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3ImportlistBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3ImportlistSchemaQueryKey() {
  return ['api', '/api/v3/importlist/schema'] as const
}

export function getApiV3ImportlistSchemaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.importlist.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.schema.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.importlist.schema.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.importlist.schema.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ImportlistSchemaQueryKey>
  >({
    queryKey: getApiV3ImportlistSchemaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.importlist.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ImportlistSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.importlist.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.importlist.schema.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ImportlistSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.importlist.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ImportlistSchemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3ImportlistSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.importlist.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.importlist.schema.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ImportlistSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.importlist.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ImportlistSchemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3ImportlistTestMutationKey() {
  return ['api', '/api/v3/importlist/test', 'POST'] as const
}

export function getPostApiV3ImportlistTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.importlist.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.importlist.test.post>[0]
      options?: Parameters<typeof client.api.v3.importlist.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3ImportlistTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.importlist.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3ImportlistTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.importlist.test.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.importlist.test.post>[0]
          options?: Parameters<typeof client.api.v3.importlist.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3ImportlistTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3ImportlistTestallMutationKey() {
  return ['api', '/api/v3/importlist/testall', 'POST'] as const
}

export function getPostApiV3ImportlistTestallMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.importlist.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.importlist.testall.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.importlist.testall.post>[0]
      options?: Parameters<typeof client.api.v3.importlist.testall.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3ImportlistTestallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.importlist.testall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3ImportlistTestall<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.importlist.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.importlist.testall.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v3.importlist.testall.post>[0]
          options?: Parameters<typeof client.api.v3.importlist.testall.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3ImportlistTestallMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3ImportlistActionNameMutationKey() {
  return ['api', '/api/v3/importlist/action/{name}', 'POST'] as const
}

export function getPostApiV3ImportlistActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.importlist.action>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist.action>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.importlist.action>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.importlist.action>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3ImportlistActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.importlist.action(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3ImportlistActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.importlist.action>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.importlist.action>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.importlist.action>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.importlist.action>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3ImportlistActionNameMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3ConfigImportlistQueryKey() {
  return ['api', '/api/v3/config/importlist'] as const
}

export function getApiV3ConfigImportlistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.importlist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.importlist.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.config.importlist.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.config.importlist.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ConfigImportlistQueryKey>
  >({
    queryKey: getApiV3ConfigImportlistQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.config.importlist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ConfigImportlist<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.importlist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.importlist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.config.importlist.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigImportlistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.importlist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ConfigImportlistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3ConfigImportlist<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.importlist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.importlist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.config.importlist.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigImportlistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.importlist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ConfigImportlistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3ConfigImportlistIdQueryKey(
  params: Parameters<typeof client.api.v3.config.importlist>[0],
) {
  return ['api', '/api/v3/config/importlist/{id}', params] as const
}

export function getApiV3ConfigImportlistIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.importlist>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.config.importlist>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ConfigImportlistIdQueryKey>
  >({
    queryKey: getApiV3ConfigImportlistIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.config
        .importlist(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ConfigImportlistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.importlist>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigImportlistIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.importlist>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV3ConfigImportlistIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV3ConfigImportlistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.importlist>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigImportlistIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.importlist>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV3ConfigImportlistIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV3ConfigImportlistIdMutationKey() {
  return ['api', '/api/v3/config/importlist/{id}', 'PUT'] as const
}

export function getPutApiV3ConfigImportlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.config.importlist>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.config.importlist>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.config.importlist>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ConfigImportlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.config.importlist(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ConfigImportlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.config.importlist>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.importlist>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.config.importlist>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.config.importlist>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ConfigImportlistIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3ExclusionsQueryKey() {
  return ['api', '/api/v3/exclusions'] as const
}

export function getApiV3ExclusionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.exclusions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.exclusions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.exclusions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.exclusions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ExclusionsQueryKey>
  >({
    queryKey: getApiV3ExclusionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.exclusions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Exclusions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.exclusions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.exclusions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.exclusions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ExclusionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.exclusions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ExclusionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Exclusions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.exclusions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.exclusions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.exclusions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ExclusionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.exclusions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ExclusionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3ExclusionsMutationKey() {
  return ['api', '/api/v3/exclusions', 'POST'] as const
}

export function getPostApiV3ExclusionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.exclusions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.exclusions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.exclusions.post>[0]
      options?: Parameters<typeof client.api.v3.exclusions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3ExclusionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.exclusions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Exclusions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.exclusions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.exclusions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.exclusions.post>[0]
          options?: Parameters<typeof client.api.v3.exclusions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3ExclusionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3ExclusionsPagedQueryKey(
  options?: Parameters<typeof client.api.v3.exclusions.paged.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/exclusions/paged', keyArgs] as const
}

export function getApiV3ExclusionsPagedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.exclusions.paged.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.exclusions.paged.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.exclusions.paged.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.exclusions.paged.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ExclusionsPagedQueryKey>
  >({
    queryKey: getApiV3ExclusionsPagedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.exclusions.paged.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ExclusionsPaged<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.exclusions.paged.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.exclusions.paged.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.exclusions.paged.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ExclusionsPagedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.exclusions.paged.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ExclusionsPagedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3ExclusionsPaged<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.exclusions.paged.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.exclusions.paged.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.exclusions.paged.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ExclusionsPagedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.exclusions.paged.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ExclusionsPagedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3ExclusionsIdQueryKey(
  params: Parameters<typeof client.api.v3.exclusions>[0],
) {
  return ['api', '/api/v3/exclusions/{id}', params] as const
}

export function getApiV3ExclusionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.exclusions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.exclusions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.exclusions>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.exclusions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.exclusions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ExclusionsIdQueryKey>
  >({
    queryKey: getApiV3ExclusionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .exclusions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ExclusionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.exclusions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.exclusions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.exclusions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.exclusions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ExclusionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.exclusions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ExclusionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3ExclusionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.exclusions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.exclusions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.exclusions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.exclusions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ExclusionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.exclusions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ExclusionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV3ExclusionsIdMutationKey() {
  return ['api', '/api/v3/exclusions/{id}', 'PUT'] as const
}

export function getPutApiV3ExclusionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.exclusions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.exclusions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.exclusions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.exclusions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.exclusions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ExclusionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.exclusions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ExclusionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.exclusions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.exclusions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.exclusions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.exclusions>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.exclusions>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ExclusionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3ExclusionsIdMutationKey() {
  return ['api', '/api/v3/exclusions/{id}', 'DELETE'] as const
}

export function getDeleteApiV3ExclusionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.exclusions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.exclusions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.exclusions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.exclusions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.exclusions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3ExclusionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.exclusions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3ExclusionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.exclusions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.exclusions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.exclusions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.exclusions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.exclusions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3ExclusionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV3ExclusionsBulkMutationKey() {
  return ['api', '/api/v3/exclusions/bulk', 'POST'] as const
}

export function getPostApiV3ExclusionsBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.exclusions.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.exclusions.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.exclusions.bulk.post>[0]
      options?: Parameters<typeof client.api.v3.exclusions.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3ExclusionsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.exclusions.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3ExclusionsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.exclusions.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.exclusions.bulk.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.exclusions.bulk.post>[0]
          options?: Parameters<typeof client.api.v3.exclusions.bulk.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3ExclusionsBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3ExclusionsBulkMutationKey() {
  return ['api', '/api/v3/exclusions/bulk', 'DELETE'] as const
}

export function getDeleteApiV3ExclusionsBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.exclusions.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.exclusions.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.exclusions.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.exclusions.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3ExclusionsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.exclusions.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3ExclusionsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.exclusions.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.exclusions.bulk.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.exclusions.bulk.delete>[0]
          options?: Parameters<typeof client.api.v3.exclusions.bulk.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3ExclusionsBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3ImportlistMovieQueryKey(
  options?: Parameters<typeof client.api.v3.importlist.movie.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/importlist/movie', keyArgs] as const
}

export function getApiV3ImportlistMovieQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.importlist.movie.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.movie.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.importlist.movie.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.importlist.movie.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ImportlistMovieQueryKey>
  >({
    queryKey: getApiV3ImportlistMovieQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.importlist.movie.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ImportlistMovie<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.importlist.movie.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.movie.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.importlist.movie.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ImportlistMovieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.importlist.movie.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ImportlistMovieQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3ImportlistMovie<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.importlist.movie.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.movie.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.importlist.movie.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ImportlistMovieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.importlist.movie.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ImportlistMovieQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3ImportlistMovieMutationKey() {
  return ['api', '/api/v3/importlist/movie', 'POST'] as const
}

export function getPostApiV3ImportlistMovieMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.movie.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.importlist.movie.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.importlist.movie.post>[0]
      options?: Parameters<typeof client.api.v3.importlist.movie.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3ImportlistMovieMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.importlist.movie.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3ImportlistMovie<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.importlist.movie.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.importlist.movie.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.importlist.movie.post>[0]
          options?: Parameters<typeof client.api.v3.importlist.movie.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3ImportlistMovieMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3IndexerQueryKey() {
  return ['api', '/api/v3/indexer'] as const
}

export function getApiV3IndexerQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.indexer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.indexer.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.indexer.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3IndexerQueryKey>
  >({
    queryKey: getApiV3IndexerQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.indexer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Indexer<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.indexer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.indexer.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3IndexerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.indexer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3IndexerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Indexer<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.indexer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.indexer.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3IndexerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.indexer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3IndexerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3IndexerMutationKey() {
  return ['api', '/api/v3/indexer', 'POST'] as const
}

export function getPostApiV3IndexerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.indexer.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.indexer.post>[0]
      options?: Parameters<typeof client.api.v3.indexer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3IndexerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.indexer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Indexer<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.indexer.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.indexer.post>[0]
          options?: Parameters<typeof client.api.v3.indexer.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3IndexerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3IndexerIdQueryKey(params: Parameters<typeof client.api.v3.indexer>[0]) {
  return ['api', '/api/v3/indexer/{id}', params] as const
}

export function getApiV3IndexerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.indexer>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.indexer>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3IndexerIdQueryKey>
  >({
    queryKey: getApiV3IndexerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .indexer(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3IndexerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.indexer>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3IndexerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.indexer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3IndexerIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3IndexerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.indexer>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3IndexerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.indexer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3IndexerIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV3IndexerIdMutationKey() {
  return ['api', '/api/v3/indexer/{id}', 'PUT'] as const
}

export function getPutApiV3IndexerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.indexer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.indexer>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.indexer>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3IndexerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.indexer(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3IndexerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.indexer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.indexer>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.indexer>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3IndexerIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3IndexerIdMutationKey() {
  return ['api', '/api/v3/indexer/{id}', 'DELETE'] as const
}

export function getDeleteApiV3IndexerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.indexer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.indexer>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.indexer>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3IndexerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.indexer(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3IndexerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.indexer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.indexer>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.indexer>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3IndexerIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV3IndexerBulkMutationKey() {
  return ['api', '/api/v3/indexer/bulk', 'PUT'] as const
}

export function getPutApiV3IndexerBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.indexer.bulk.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.indexer.bulk.put>[0]
      options?: Parameters<typeof client.api.v3.indexer.bulk.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3IndexerBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.indexer.bulk.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3IndexerBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.indexer.bulk.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.indexer.bulk.put>[0]
          options?: Parameters<typeof client.api.v3.indexer.bulk.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3IndexerBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3IndexerBulkMutationKey() {
  return ['api', '/api/v3/indexer/bulk', 'DELETE'] as const
}

export function getDeleteApiV3IndexerBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.indexer.bulk.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.indexer.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.indexer.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3IndexerBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.indexer.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3IndexerBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.indexer.bulk.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.indexer.bulk.delete>[0]
          options?: Parameters<typeof client.api.v3.indexer.bulk.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3IndexerBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3IndexerSchemaQueryKey() {
  return ['api', '/api/v3/indexer/schema'] as const
}

export function getApiV3IndexerSchemaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.indexer.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.schema.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.indexer.schema.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.indexer.schema.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3IndexerSchemaQueryKey>
  >({
    queryKey: getApiV3IndexerSchemaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.indexer.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3IndexerSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.indexer.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.indexer.schema.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3IndexerSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.indexer.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3IndexerSchemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3IndexerSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.indexer.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.indexer.schema.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3IndexerSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.indexer.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3IndexerSchemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3IndexerTestMutationKey() {
  return ['api', '/api/v3/indexer/test', 'POST'] as const
}

export function getPostApiV3IndexerTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.indexer.test.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.indexer.test.post>[0]
      options?: Parameters<typeof client.api.v3.indexer.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3IndexerTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.indexer.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3IndexerTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.indexer.test.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.indexer.test.post>[0]
          options?: Parameters<typeof client.api.v3.indexer.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3IndexerTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3IndexerTestallMutationKey() {
  return ['api', '/api/v3/indexer/testall', 'POST'] as const
}

export function getPostApiV3IndexerTestallMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.testall.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.indexer.testall.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.indexer.testall.post>[0]
      options?: Parameters<typeof client.api.v3.indexer.testall.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3IndexerTestallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.indexer.testall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3IndexerTestall<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexer.testall.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.indexer.testall.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v3.indexer.testall.post>[0]
          options?: Parameters<typeof client.api.v3.indexer.testall.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3IndexerTestallMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3IndexerActionNameMutationKey() {
  return ['api', '/api/v3/indexer/action/{name}', 'POST'] as const
}

export function getPostApiV3IndexerActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.indexer.action>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer.action>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.indexer.action>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.indexer.action>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3IndexerActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.indexer.action(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3IndexerActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.indexer.action>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.indexer.action>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.indexer.action>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.indexer.action>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3IndexerActionNameMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3ConfigIndexerQueryKey() {
  return ['api', '/api/v3/config/indexer'] as const
}

export function getApiV3ConfigIndexerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.indexer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.indexer.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.config.indexer.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.config.indexer.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ConfigIndexerQueryKey>
  >({
    queryKey: getApiV3ConfigIndexerQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.config.indexer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ConfigIndexer<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.indexer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.indexer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.config.indexer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigIndexerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.indexer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ConfigIndexerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3ConfigIndexer<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.indexer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.indexer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.config.indexer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigIndexerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.indexer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ConfigIndexerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3ConfigIndexerIdQueryKey(
  params: Parameters<typeof client.api.v3.config.indexer>[0],
) {
  return ['api', '/api/v3/config/indexer/{id}', params] as const
}

export function getApiV3ConfigIndexerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.indexer>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.config.indexer>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ConfigIndexerIdQueryKey>
  >({
    queryKey: getApiV3ConfigIndexerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.config
        .indexer(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ConfigIndexerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.indexer>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigIndexerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.indexer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV3ConfigIndexerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV3ConfigIndexerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.indexer>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigIndexerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.indexer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV3ConfigIndexerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV3ConfigIndexerIdMutationKey() {
  return ['api', '/api/v3/config/indexer/{id}', 'PUT'] as const
}

export function getPutApiV3ConfigIndexerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.config.indexer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.config.indexer>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.config.indexer>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ConfigIndexerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.config.indexer(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ConfigIndexerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.config.indexer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.indexer>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.config.indexer>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.config.indexer>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ConfigIndexerIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3IndexerflagQueryKey() {
  return ['api', '/api/v3/indexerflag'] as const
}

export function getApiV3IndexerflagQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.indexerflag.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexerflag.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.indexerflag.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.indexerflag.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3IndexerflagQueryKey>
  >({
    queryKey: getApiV3IndexerflagQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.indexerflag.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Indexerflag<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.indexerflag.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexerflag.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.indexerflag.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3IndexerflagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.indexerflag.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3IndexerflagQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Indexerflag<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.indexerflag.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.indexerflag.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.indexerflag.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3IndexerflagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.indexerflag.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3IndexerflagQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3LanguageQueryKey() {
  return ['api', '/api/v3/language'] as const
}

export function getApiV3LanguageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.language.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.language.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.language.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.language.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3LanguageQueryKey>
  >({
    queryKey: getApiV3LanguageQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.language.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Language<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.language.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.language.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.language.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3LanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.language.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3LanguageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Language<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.language.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.language.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.language.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3LanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.language.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3LanguageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3LanguageIdQueryKey(params: Parameters<typeof client.api.v3.language>[0]) {
  return ['api', '/api/v3/language/{id}', params] as const
}

export function getApiV3LanguageIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.language>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.language>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.language>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.language>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.language>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3LanguageIdQueryKey>
  >({
    queryKey: getApiV3LanguageIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .language(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3LanguageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.language>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.language>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.language>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.language>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3LanguageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.language>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3LanguageIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3LanguageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.language>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.language>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.language>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.language>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3LanguageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.language>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3LanguageIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3LocalizationQueryKey() {
  return ['api', '/api/v3/localization'] as const
}

export function getApiV3LocalizationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.localization.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.localization.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.localization.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.localization.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3LocalizationQueryKey>
  >({
    queryKey: getApiV3LocalizationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.localization.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Localization<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.localization.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.localization.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.localization.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3LocalizationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.localization.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3LocalizationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Localization<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.localization.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.localization.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.localization.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3LocalizationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.localization.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3LocalizationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3LocalizationLanguageQueryKey() {
  return ['api', '/api/v3/localization/language'] as const
}

export function getApiV3LocalizationLanguageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.localization.language.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.localization.language.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v3.localization.language.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.localization.language.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3LocalizationLanguageQueryKey>
  >({
    queryKey: getApiV3LocalizationLanguageQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.localization.language.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3LocalizationLanguage<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.localization.language.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.localization.language.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.localization.language.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3LocalizationLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.localization.language.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3LocalizationLanguageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3LocalizationLanguage<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.localization.language.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.localization.language.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.localization.language.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3LocalizationLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.localization.language.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3LocalizationLanguageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3LogQueryKey(options?: Parameters<typeof client.api.v3.log.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/log', keyArgs] as const
}

export function getApiV3LogQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.log.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.log.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.log.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.log.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3LogQueryKey>
  >({
    queryKey: getApiV3LogQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.log.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Log<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.log.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.log.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.log.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3LogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.log.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3LogQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Log<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.log.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.log.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.log.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3LogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.log.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3LogQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3LogFileQueryKey() {
  return ['api', '/api/v3/log/file'] as const
}

export function getApiV3LogFileQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.log.file.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.log.file.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.log.file.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.log.file.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3LogFileQueryKey>
  >({
    queryKey: getApiV3LogFileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.log.file.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3LogFile<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.log.file.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.log.file.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.log.file.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3LogFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.log.file.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3LogFileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3LogFile<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.log.file.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.log.file.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.log.file.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3LogFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.log.file.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3LogFileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3LogFileFilenameQueryKey(
  params: Parameters<typeof client.api.v3.log.file>[0],
) {
  return ['api', '/api/v3/log/file/{filename}', params] as const
}

export function getApiV3LogFileFilenameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.log.file>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.log.file>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3LogFileFilenameQueryKey>
  >({
    queryKey: getApiV3LogFileFilenameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.log
        .file(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3LogFileFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.log.file>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3LogFileFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.log.file>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV3LogFileFilenameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV3LogFileFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.log.file>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3LogFileFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.log.file>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV3LogFileFilenameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV3ManualimportQueryKey(
  options?: Parameters<typeof client.api.v3.manualimport.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/manualimport', keyArgs] as const
}

export function getApiV3ManualimportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.manualimport.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.manualimport.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.manualimport.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.manualimport.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ManualimportQueryKey>
  >({
    queryKey: getApiV3ManualimportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.manualimport.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Manualimport<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.manualimport.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.manualimport.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.manualimport.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ManualimportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.manualimport.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ManualimportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Manualimport<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.manualimport.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.manualimport.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.manualimport.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ManualimportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.manualimport.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ManualimportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3ManualimportMutationKey() {
  return ['api', '/api/v3/manualimport', 'POST'] as const
}

export function getPostApiV3ManualimportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.manualimport.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.manualimport.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.manualimport.post>[0]
      options?: Parameters<typeof client.api.v3.manualimport.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3ManualimportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.manualimport.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Manualimport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.manualimport.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.manualimport.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.manualimport.post>[0]
          options?: Parameters<typeof client.api.v3.manualimport.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3ManualimportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3MediacoverMovieIdFilenameQueryKey(
  params: Parameters<typeof client.api.v3.mediacover>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.mediacover>>[0],
) {
  return ['api', '/api/v3/mediacover/{movieId}/{filename}', params, params2] as const
}

export function getApiV3MediacoverMovieIdFilenameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.mediacover>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.mediacover>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3MediacoverMovieIdFilenameQueryKey>
  >({
    queryKey: getApiV3MediacoverMovieIdFilenameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .mediacover(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3MediacoverMovieIdFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.mediacover>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.mediacover>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MediacoverMovieIdFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV3MediacoverMovieIdFilenameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV3MediacoverMovieIdFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.mediacover>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.mediacover>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MediacoverMovieIdFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.mediacover>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV3MediacoverMovieIdFilenameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV3ConfigMediamanagementQueryKey() {
  return ['api', '/api/v3/config/mediamanagement'] as const
}

export function getApiV3ConfigMediamanagementQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.mediamanagement.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.config.mediamanagement.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v3.config.mediamanagement.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.config.mediamanagement.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ConfigMediamanagementQueryKey>
  >({
    queryKey: getApiV3ConfigMediamanagementQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.config.mediamanagement.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ConfigMediamanagement<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.mediamanagement.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.config.mediamanagement.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.config.mediamanagement.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigMediamanagementQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.mediamanagement.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ConfigMediamanagementQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3ConfigMediamanagement<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.mediamanagement.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.config.mediamanagement.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.config.mediamanagement.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigMediamanagementQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.mediamanagement.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ConfigMediamanagementQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3ConfigMediamanagementIdQueryKey(
  params: Parameters<typeof client.api.v3.config.mediamanagement>[0],
) {
  return ['api', '/api/v3/config/mediamanagement/{id}', params] as const
}

export function getApiV3ConfigMediamanagementIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.mediamanagement>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ConfigMediamanagementIdQueryKey>
  >({
    queryKey: getApiV3ConfigMediamanagementIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.config
        .mediamanagement(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ConfigMediamanagementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.mediamanagement>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigMediamanagementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV3ConfigMediamanagementIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV3ConfigMediamanagementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.mediamanagement>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigMediamanagementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.mediamanagement>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV3ConfigMediamanagementIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV3ConfigMediamanagementIdMutationKey() {
  return ['api', '/api/v3/config/mediamanagement/{id}', 'PUT'] as const
}

export function getPutApiV3ConfigMediamanagementIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.config.mediamanagement>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ConfigMediamanagementIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.config.mediamanagement(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ConfigMediamanagementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.config.mediamanagement>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.config.mediamanagement>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ConfigMediamanagementIdMutationOptions<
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

export function getApiV3MetadataQueryKey() {
  return ['api', '/api/v3/metadata'] as const
}

export function getApiV3MetadataQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.metadata.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.metadata.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3MetadataQueryKey>
  >({
    queryKey: getApiV3MetadataQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.metadata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Metadata<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.metadata.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.metadata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3MetadataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Metadata<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.metadata.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.metadata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3MetadataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3MetadataMutationKey() {
  return ['api', '/api/v3/metadata', 'POST'] as const
}

export function getPostApiV3MetadataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.metadata.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.metadata.post>[0]
      options?: Parameters<typeof client.api.v3.metadata.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3MetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Metadata<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.metadata.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.metadata.post>[0]
          options?: Parameters<typeof client.api.v3.metadata.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3MetadataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3MetadataIdQueryKey(params: Parameters<typeof client.api.v3.metadata>[0]) {
  return ['api', '/api/v3/metadata/{id}', params] as const
}

export function getApiV3MetadataIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.metadata>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.metadata>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3MetadataIdQueryKey>
  >({
    queryKey: getApiV3MetadataIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .metadata(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3MetadataId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.metadata>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MetadataIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.metadata>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3MetadataIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3MetadataId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.metadata>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MetadataIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.metadata>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3MetadataIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV3MetadataIdMutationKey() {
  return ['api', '/api/v3/metadata/{id}', 'PUT'] as const
}

export function getPutApiV3MetadataIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.metadata>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.metadata>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.metadata>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3MetadataIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.metadata(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3MetadataId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.metadata>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.metadata>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.metadata>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3MetadataIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3MetadataIdMutationKey() {
  return ['api', '/api/v3/metadata/{id}', 'DELETE'] as const
}

export function getDeleteApiV3MetadataIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.metadata>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.metadata>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.metadata>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3MetadataIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.metadata(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3MetadataId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.metadata>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.metadata>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.metadata>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3MetadataIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3MetadataSchemaQueryKey() {
  return ['api', '/api/v3/metadata/schema'] as const
}

export function getApiV3MetadataSchemaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.metadata.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.schema.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.metadata.schema.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.metadata.schema.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3MetadataSchemaQueryKey>
  >({
    queryKey: getApiV3MetadataSchemaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.metadata.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3MetadataSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.metadata.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.metadata.schema.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MetadataSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.metadata.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3MetadataSchemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3MetadataSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.metadata.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.metadata.schema.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MetadataSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.metadata.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3MetadataSchemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3MetadataTestMutationKey() {
  return ['api', '/api/v3/metadata/test', 'POST'] as const
}

export function getPostApiV3MetadataTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.metadata.test.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.metadata.test.post>[0]
      options?: Parameters<typeof client.api.v3.metadata.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3MetadataTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.metadata.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3MetadataTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.metadata.test.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.metadata.test.post>[0]
          options?: Parameters<typeof client.api.v3.metadata.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3MetadataTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3MetadataTestallMutationKey() {
  return ['api', '/api/v3/metadata/testall', 'POST'] as const
}

export function getPostApiV3MetadataTestallMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.testall.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.metadata.testall.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.metadata.testall.post>[0]
      options?: Parameters<typeof client.api.v3.metadata.testall.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3MetadataTestallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.metadata.testall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3MetadataTestall<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.metadata.testall.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.metadata.testall.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v3.metadata.testall.post>[0]
          options?: Parameters<typeof client.api.v3.metadata.testall.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3MetadataTestallMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3MetadataActionNameMutationKey() {
  return ['api', '/api/v3/metadata/action/{name}', 'POST'] as const
}

export function getPostApiV3MetadataActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.metadata.action>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata.action>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.metadata.action>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.metadata.action>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3MetadataActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.metadata.action(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3MetadataActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.metadata.action>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.metadata.action>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.metadata.action>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.metadata.action>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3MetadataActionNameMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3ConfigMetadataQueryKey() {
  return ['api', '/api/v3/config/metadata'] as const
}

export function getApiV3ConfigMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.metadata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.metadata.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.config.metadata.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.config.metadata.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ConfigMetadataQueryKey>
  >({
    queryKey: getApiV3ConfigMetadataQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.config.metadata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ConfigMetadata<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.metadata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.metadata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.config.metadata.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.metadata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ConfigMetadataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3ConfigMetadata<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.metadata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.metadata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.config.metadata.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.metadata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ConfigMetadataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3ConfigMetadataIdQueryKey(
  params: Parameters<typeof client.api.v3.config.metadata>[0],
) {
  return ['api', '/api/v3/config/metadata/{id}', params] as const
}

export function getApiV3ConfigMetadataIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.metadata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.metadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.metadata>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.config.metadata>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.metadata>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ConfigMetadataIdQueryKey>
  >({
    queryKey: getApiV3ConfigMetadataIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.config
        .metadata(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ConfigMetadataId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.metadata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.metadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.metadata>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.metadata>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigMetadataIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.metadata>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV3ConfigMetadataIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV3ConfigMetadataId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.metadata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.metadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.metadata>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.metadata>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigMetadataIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.metadata>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV3ConfigMetadataIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV3ConfigMetadataIdMutationKey() {
  return ['api', '/api/v3/config/metadata/{id}', 'PUT'] as const
}

export function getPutApiV3ConfigMetadataIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.metadata>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.config.metadata>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.metadata>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.config.metadata>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.config.metadata>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ConfigMetadataIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.config.metadata(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ConfigMetadataId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.metadata>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.config.metadata>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.metadata>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.config.metadata>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.config.metadata>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ConfigMetadataIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3WantedMissingQueryKey(
  options?: Parameters<typeof client.api.v3.wanted.missing.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/wanted/missing', keyArgs] as const
}

export function getApiV3WantedMissingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.wanted.missing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.wanted.missing.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.wanted.missing.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.wanted.missing.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3WantedMissingQueryKey>
  >({
    queryKey: getApiV3WantedMissingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.wanted.missing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3WantedMissing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.wanted.missing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.wanted.missing.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.wanted.missing.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3WantedMissingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.wanted.missing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3WantedMissingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3WantedMissing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.wanted.missing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.wanted.missing.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.wanted.missing.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3WantedMissingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.wanted.missing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3WantedMissingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3MovieQueryKey(options?: Parameters<typeof client.api.v3.movie.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/movie', keyArgs] as const
}

export function getApiV3MovieQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.movie.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.movie.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.movie.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.movie.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3MovieQueryKey>
  >({
    queryKey: getApiV3MovieQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.movie.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Movie<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.movie.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.movie.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.movie.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MovieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.movie.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3MovieQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Movie<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.movie.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.movie.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.movie.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MovieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.movie.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3MovieQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3MovieMutationKey() {
  return ['api', '/api/v3/movie', 'POST'] as const
}

export function getPostApiV3MovieMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.movie.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.movie.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.movie.post>[0]
      options?: Parameters<typeof client.api.v3.movie.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3MovieMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.movie.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Movie<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.movie.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.movie.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.movie.post>[0]
          options?: Parameters<typeof client.api.v3.movie.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3MovieMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3MovieIdQueryKey(params: Parameters<typeof client.api.v3.movie>[0]) {
  return ['api', '/api/v3/movie/{id}', params] as const
}

export function getApiV3MovieIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.movie>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.movie>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3MovieIdQueryKey>
  >({
    queryKey: getApiV3MovieIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .movie(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3MovieId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.movie>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MovieIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.movie>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3MovieIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3MovieId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.movie>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MovieIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.movie>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3MovieIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV3MovieIdMutationKey() {
  return ['api', '/api/v3/movie/{id}', 'PUT'] as const
}

export function getPutApiV3MovieIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.movie>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.movie>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.movie>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3MovieIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.movie(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3MovieId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.movie>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.movie>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.movie>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3MovieIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3MovieIdMutationKey() {
  return ['api', '/api/v3/movie/{id}', 'DELETE'] as const
}

export function getDeleteApiV3MovieIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.movie>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.movie>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.movie>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3MovieIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.movie(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3MovieId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.movie>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.movie>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.movie>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3MovieIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV3MovieEditorMutationKey() {
  return ['api', '/api/v3/movie/editor', 'PUT'] as const
}

export function getPutApiV3MovieEditorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.movie.editor.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.movie.editor.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.movie.editor.put>[0]
      options?: Parameters<typeof client.api.v3.movie.editor.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3MovieEditorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.movie.editor.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3MovieEditor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.movie.editor.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.movie.editor.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.movie.editor.put>[0]
          options?: Parameters<typeof client.api.v3.movie.editor.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3MovieEditorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3MovieEditorMutationKey() {
  return ['api', '/api/v3/movie/editor', 'DELETE'] as const
}

export function getDeleteApiV3MovieEditorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.movie.editor.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.movie.editor.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.movie.editor.delete>[0]
      options?: Parameters<typeof client.api.v3.movie.editor.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3MovieEditorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.movie.editor.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3MovieEditor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.movie.editor.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.movie.editor.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.movie.editor.delete>[0]
          options?: Parameters<typeof client.api.v3.movie.editor.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3MovieEditorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3MoviefileQueryKey(
  options?: Parameters<typeof client.api.v3.moviefile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/moviefile', keyArgs] as const
}

export function getApiV3MoviefileQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.moviefile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.moviefile.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.moviefile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.moviefile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3MoviefileQueryKey>
  >({
    queryKey: getApiV3MoviefileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.moviefile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Moviefile<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.moviefile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.moviefile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.moviefile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MoviefileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.moviefile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3MoviefileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Moviefile<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.moviefile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.moviefile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.moviefile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MoviefileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.moviefile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3MoviefileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3MoviefileIdQueryKey(params: Parameters<typeof client.api.v3.moviefile>[0]) {
  return ['api', '/api/v3/moviefile/{id}', params] as const
}

export function getApiV3MoviefileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.moviefile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.moviefile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.moviefile>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.moviefile>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.moviefile>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3MoviefileIdQueryKey>
  >({
    queryKey: getApiV3MoviefileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .moviefile(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3MoviefileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.moviefile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.moviefile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.moviefile>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.moviefile>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MoviefileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.moviefile>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3MoviefileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3MoviefileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.moviefile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.moviefile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.moviefile>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.moviefile>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MoviefileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.moviefile>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3MoviefileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV3MoviefileIdMutationKey() {
  return ['api', '/api/v3/moviefile/{id}', 'PUT'] as const
}

export function getPutApiV3MoviefileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.moviefile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.moviefile>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.moviefile>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.moviefile>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.moviefile>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3MoviefileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.moviefile(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3MoviefileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.moviefile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.moviefile>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.moviefile>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.moviefile>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.moviefile>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3MoviefileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3MoviefileIdMutationKey() {
  return ['api', '/api/v3/moviefile/{id}', 'DELETE'] as const
}

export function getDeleteApiV3MoviefileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.moviefile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.moviefile>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.moviefile>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.moviefile>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.moviefile>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3MoviefileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.moviefile(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3MoviefileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.moviefile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.moviefile>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.moviefile>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.moviefile>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.moviefile>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3MoviefileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV3MoviefileEditorMutationKey() {
  return ['api', '/api/v3/moviefile/editor', 'PUT'] as const
}

export function getPutApiV3MoviefileEditorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.moviefile.editor.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.moviefile.editor.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.moviefile.editor.put>[0]
      options?: Parameters<typeof client.api.v3.moviefile.editor.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3MoviefileEditorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.moviefile.editor.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3MoviefileEditor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.moviefile.editor.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.moviefile.editor.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.moviefile.editor.put>[0]
          options?: Parameters<typeof client.api.v3.moviefile.editor.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3MoviefileEditorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV3MoviefileBulkMutationKey() {
  return ['api', '/api/v3/moviefile/bulk', 'PUT'] as const
}

export function getPutApiV3MoviefileBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.moviefile.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.moviefile.bulk.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.moviefile.bulk.put>[0]
      options?: Parameters<typeof client.api.v3.moviefile.bulk.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3MoviefileBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.moviefile.bulk.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3MoviefileBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.moviefile.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.moviefile.bulk.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.moviefile.bulk.put>[0]
          options?: Parameters<typeof client.api.v3.moviefile.bulk.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3MoviefileBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3MoviefileBulkMutationKey() {
  return ['api', '/api/v3/moviefile/bulk', 'DELETE'] as const
}

export function getDeleteApiV3MoviefileBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.moviefile.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.moviefile.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.moviefile.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.moviefile.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3MoviefileBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.moviefile.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3MoviefileBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.moviefile.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.moviefile.bulk.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.moviefile.bulk.delete>[0]
          options?: Parameters<typeof client.api.v3.moviefile.bulk.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3MoviefileBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3MovieIdFolderQueryKey(params: Parameters<typeof client.api.v3.movie>[0]) {
  return ['api', '/api/v3/movie/{id}/folder', params] as const
}

export function getApiV3MovieIdFolderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['folder']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['folder']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.movie>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.movie>['folder']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['folder']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3MovieIdFolderQueryKey>
  >({
    queryKey: getApiV3MovieIdFolderQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .movie(params)
        .folder.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3MovieIdFolder<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['folder']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['folder']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.movie>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['folder']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MovieIdFolderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.movie>['folder']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3MovieIdFolderQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3MovieIdFolder<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['folder']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['folder']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.movie>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.movie>['folder']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MovieIdFolderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.movie>['folder']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3MovieIdFolderQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3MovieImportMutationKey() {
  return ['api', '/api/v3/movie/import', 'POST'] as const
}

export function getPostApiV3MovieImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.movie.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.movie.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.movie.import.post>[0]
      options?: Parameters<typeof client.api.v3.movie.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3MovieImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.movie.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3MovieImport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.movie.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.movie.import.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.movie.import.post>[0]
          options?: Parameters<typeof client.api.v3.movie.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3MovieImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3MovieLookupTmdbQueryKey(
  options?: Parameters<typeof client.api.v3.movie.lookup.tmdb.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/movie/lookup/tmdb', keyArgs] as const
}

export function getApiV3MovieLookupTmdbQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.movie.lookup.tmdb.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.movie.lookup.tmdb.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.movie.lookup.tmdb.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.movie.lookup.tmdb.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3MovieLookupTmdbQueryKey>
  >({
    queryKey: getApiV3MovieLookupTmdbQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.movie.lookup.tmdb.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3MovieLookupTmdb<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.movie.lookup.tmdb.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.movie.lookup.tmdb.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.movie.lookup.tmdb.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MovieLookupTmdbQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.movie.lookup.tmdb.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3MovieLookupTmdbQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3MovieLookupTmdb<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.movie.lookup.tmdb.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.movie.lookup.tmdb.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.movie.lookup.tmdb.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MovieLookupTmdbQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.movie.lookup.tmdb.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3MovieLookupTmdbQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3MovieLookupImdbQueryKey(
  options?: Parameters<typeof client.api.v3.movie.lookup.imdb.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/movie/lookup/imdb', keyArgs] as const
}

export function getApiV3MovieLookupImdbQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.movie.lookup.imdb.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.movie.lookup.imdb.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.movie.lookup.imdb.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.movie.lookup.imdb.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3MovieLookupImdbQueryKey>
  >({
    queryKey: getApiV3MovieLookupImdbQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.movie.lookup.imdb.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3MovieLookupImdb<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.movie.lookup.imdb.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.movie.lookup.imdb.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.movie.lookup.imdb.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MovieLookupImdbQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.movie.lookup.imdb.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3MovieLookupImdbQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3MovieLookupImdb<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.movie.lookup.imdb.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.movie.lookup.imdb.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.movie.lookup.imdb.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MovieLookupImdbQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.movie.lookup.imdb.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3MovieLookupImdbQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3MovieLookupQueryKey(
  options?: Parameters<typeof client.api.v3.movie.lookup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/movie/lookup', keyArgs] as const
}

export function getApiV3MovieLookupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.movie.lookup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.movie.lookup.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.movie.lookup.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.movie.lookup.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3MovieLookupQueryKey>
  >({
    queryKey: getApiV3MovieLookupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.movie.lookup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3MovieLookup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.movie.lookup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.movie.lookup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.movie.lookup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MovieLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.movie.lookup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3MovieLookupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3MovieLookup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.movie.lookup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.movie.lookup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.movie.lookup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MovieLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.movie.lookup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3MovieLookupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3ConfigNamingQueryKey() {
  return ['api', '/api/v3/config/naming'] as const
}

export function getApiV3ConfigNamingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.naming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.naming.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.config.naming.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.config.naming.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ConfigNamingQueryKey>
  >({
    queryKey: getApiV3ConfigNamingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.config.naming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ConfigNaming<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.naming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.naming.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.config.naming.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigNamingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.naming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ConfigNamingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3ConfigNaming<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.naming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.naming.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.config.naming.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigNamingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.naming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ConfigNamingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3ConfigNamingIdQueryKey(
  params: Parameters<typeof client.api.v3.config.naming>[0],
) {
  return ['api', '/api/v3/config/naming/{id}', params] as const
}

export function getApiV3ConfigNamingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.naming>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.config.naming>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ConfigNamingIdQueryKey>
  >({
    queryKey: getApiV3ConfigNamingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.config
        .naming(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ConfigNamingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.naming>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigNamingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.naming>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV3ConfigNamingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV3ConfigNamingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.naming>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigNamingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.naming>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV3ConfigNamingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV3ConfigNamingIdMutationKey() {
  return ['api', '/api/v3/config/naming/{id}', 'PUT'] as const
}

export function getPutApiV3ConfigNamingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.config.naming>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.config.naming>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.config.naming>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ConfigNamingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.config.naming(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ConfigNamingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.config.naming>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.naming>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.config.naming>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.config.naming>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ConfigNamingIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3ConfigNamingExamplesQueryKey(
  options?: Parameters<typeof client.api.v3.config.naming.examples.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/config/naming/examples', keyArgs] as const
}

export function getApiV3ConfigNamingExamplesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.naming.examples.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.config.naming.examples.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v3.config.naming.examples.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.config.naming.examples.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ConfigNamingExamplesQueryKey>
  >({
    queryKey: getApiV3ConfigNamingExamplesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.config.naming.examples.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ConfigNamingExamples<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.naming.examples.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.config.naming.examples.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.config.naming.examples.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigNamingExamplesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.naming.examples.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ConfigNamingExamplesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3ConfigNamingExamples<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.config.naming.examples.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.config.naming.examples.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.config.naming.examples.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigNamingExamplesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.naming.examples.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ConfigNamingExamplesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3NotificationQueryKey() {
  return ['api', '/api/v3/notification'] as const
}

export function getApiV3NotificationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.notification.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.notification.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.notification.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.notification.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3NotificationQueryKey>
  >({
    queryKey: getApiV3NotificationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.notification.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Notification<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.notification.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.notification.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.notification.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3NotificationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.notification.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3NotificationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Notification<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.notification.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.notification.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.notification.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3NotificationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.notification.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3NotificationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3NotificationMutationKey() {
  return ['api', '/api/v3/notification', 'POST'] as const
}

export function getPostApiV3NotificationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.notification.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.notification.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.notification.post>[0]
      options?: Parameters<typeof client.api.v3.notification.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3NotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.notification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Notification<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.notification.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.notification.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.notification.post>[0]
          options?: Parameters<typeof client.api.v3.notification.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3NotificationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3NotificationIdQueryKey(
  params: Parameters<typeof client.api.v3.notification>[0],
) {
  return ['api', '/api/v3/notification/{id}', params] as const
}

export function getApiV3NotificationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.notification>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.notification>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3NotificationIdQueryKey>
  >({
    queryKey: getApiV3NotificationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .notification(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3NotificationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.notification>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3NotificationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.notification>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV3NotificationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV3NotificationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.notification>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3NotificationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.notification>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV3NotificationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV3NotificationIdMutationKey() {
  return ['api', '/api/v3/notification/{id}', 'PUT'] as const
}

export function getPutApiV3NotificationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.notification>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.notification>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.notification>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3NotificationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.notification(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3NotificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.notification>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.notification>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.notification>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3NotificationIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3NotificationIdMutationKey() {
  return ['api', '/api/v3/notification/{id}', 'DELETE'] as const
}

export function getDeleteApiV3NotificationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.notification>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.notification>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.notification>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3NotificationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.notification(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3NotificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.notification>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.notification>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.notification>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.notification>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3NotificationIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3NotificationSchemaQueryKey() {
  return ['api', '/api/v3/notification/schema'] as const
}

export function getApiV3NotificationSchemaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.notification.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.notification.schema.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v3.notification.schema.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.notification.schema.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3NotificationSchemaQueryKey>
  >({
    queryKey: getApiV3NotificationSchemaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.notification.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3NotificationSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.notification.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.notification.schema.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.notification.schema.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3NotificationSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.notification.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3NotificationSchemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3NotificationSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.notification.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.notification.schema.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.notification.schema.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3NotificationSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.notification.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3NotificationSchemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3NotificationTestMutationKey() {
  return ['api', '/api/v3/notification/test', 'POST'] as const
}

export function getPostApiV3NotificationTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.notification.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.notification.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.notification.test.post>[0]
      options?: Parameters<typeof client.api.v3.notification.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3NotificationTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.notification.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3NotificationTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.notification.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.notification.test.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.notification.test.post>[0]
          options?: Parameters<typeof client.api.v3.notification.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3NotificationTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3NotificationTestallMutationKey() {
  return ['api', '/api/v3/notification/testall', 'POST'] as const
}

export function getPostApiV3NotificationTestallMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.notification.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.notification.testall.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.notification.testall.post>[0]
      options?: Parameters<typeof client.api.v3.notification.testall.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3NotificationTestallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.notification.testall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3NotificationTestall<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.notification.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.notification.testall.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v3.notification.testall.post>[0]
          options?: Parameters<typeof client.api.v3.notification.testall.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3NotificationTestallMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3NotificationActionNameMutationKey() {
  return ['api', '/api/v3/notification/action/{name}', 'POST'] as const
}

export function getPostApiV3NotificationActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.notification.action>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.notification.action>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.notification.action>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.notification.action>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3NotificationActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.notification.action(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3NotificationActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.notification.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.notification.action>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.notification.action>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.notification.action>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.notification.action>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3NotificationActionNameMutationOptions<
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

export function getApiV3ParseQueryKey(options?: Parameters<typeof client.api.v3.parse.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/parse', keyArgs] as const
}

export function getApiV3ParseQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.parse.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.parse.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.parse.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.parse.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ParseQueryKey>
  >({
    queryKey: getApiV3ParseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.parse.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Parse<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.parse.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.parse.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.parse.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ParseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.parse.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ParseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Parse<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.parse.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.parse.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.parse.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ParseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.parse.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ParseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPingQueryKey() {
  return ['ping', '/ping'] as const
}

export function getPingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(options?: Parameters<typeof client.ping.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPingQueryKey>
  >({
    queryKey: getPingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePing<
  TData = Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePing<
  TData = Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHeadPingQueryKey() {
  return ['ping', '/ping'] as const
}

export function getHeadPingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.head>>['error'], null>,
>(options?: Parameters<typeof client.ping.head>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHeadPingQueryKey>
  >({
    queryKey: getHeadPingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ping.head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHeadPing<
  TData = Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeadPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ping.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHeadPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHeadPing<
  TData = Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeadPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ping.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHeadPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3QualitydefinitionIdQueryKey(
  params: Parameters<typeof client.api.v3.qualitydefinition>[0],
) {
  return ['api', '/api/v3/qualitydefinition/{id}', params] as const
}

export function getApiV3QualitydefinitionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.qualitydefinition>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.qualitydefinition>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3QualitydefinitionIdQueryKey>
  >({
    queryKey: getApiV3QualitydefinitionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .qualitydefinition(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3QualitydefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.qualitydefinition>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3QualitydefinitionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.qualitydefinition>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV3QualitydefinitionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV3QualitydefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.qualitydefinition>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3QualitydefinitionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.qualitydefinition>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV3QualitydefinitionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV3QualitydefinitionIdMutationKey() {
  return ['api', '/api/v3/qualitydefinition/{id}', 'PUT'] as const
}

export function getPutApiV3QualitydefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.qualitydefinition>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.qualitydefinition>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.qualitydefinition>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3QualitydefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.qualitydefinition(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3QualitydefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.qualitydefinition>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.qualitydefinition>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.qualitydefinition>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.qualitydefinition>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3QualitydefinitionIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3QualitydefinitionQueryKey() {
  return ['api', '/api/v3/qualitydefinition'] as const
}

export function getApiV3QualitydefinitionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.qualitydefinition.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.qualitydefinition.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.qualitydefinition.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.qualitydefinition.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3QualitydefinitionQueryKey>
  >({
    queryKey: getApiV3QualitydefinitionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.qualitydefinition.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Qualitydefinition<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.qualitydefinition.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.qualitydefinition.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.qualitydefinition.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3QualitydefinitionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.qualitydefinition.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3QualitydefinitionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Qualitydefinition<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.qualitydefinition.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.qualitydefinition.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.qualitydefinition.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3QualitydefinitionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.qualitydefinition.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3QualitydefinitionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV3QualitydefinitionUpdateMutationKey() {
  return ['api', '/api/v3/qualitydefinition/update', 'PUT'] as const
}

export function getPutApiV3QualitydefinitionUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.qualitydefinition.update.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.qualitydefinition.update.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.qualitydefinition.update.put>[0]
      options?: Parameters<typeof client.api.v3.qualitydefinition.update.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3QualitydefinitionUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.qualitydefinition.update.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3QualitydefinitionUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.qualitydefinition.update.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.qualitydefinition.update.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.qualitydefinition.update.put>[0]
          options?: Parameters<typeof client.api.v3.qualitydefinition.update.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3QualitydefinitionUpdateMutationOptions<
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

export function getApiV3QualitydefinitionLimitsQueryKey() {
  return ['api', '/api/v3/qualitydefinition/limits'] as const
}

export function getApiV3QualitydefinitionLimitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.qualitydefinition.limits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.qualitydefinition.limits.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v3.qualitydefinition.limits.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.qualitydefinition.limits.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3QualitydefinitionLimitsQueryKey>
  >({
    queryKey: getApiV3QualitydefinitionLimitsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.qualitydefinition.limits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3QualitydefinitionLimits<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.qualitydefinition.limits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.qualitydefinition.limits.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.qualitydefinition.limits.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3QualitydefinitionLimitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.qualitydefinition.limits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV3QualitydefinitionLimitsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV3QualitydefinitionLimits<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.qualitydefinition.limits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.qualitydefinition.limits.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.qualitydefinition.limits.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3QualitydefinitionLimitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.qualitydefinition.limits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV3QualitydefinitionLimitsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV3QualityprofileQueryKey() {
  return ['api', '/api/v3/qualityprofile'] as const
}

export function getApiV3QualityprofileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.qualityprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.qualityprofile.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.qualityprofile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.qualityprofile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3QualityprofileQueryKey>
  >({
    queryKey: getApiV3QualityprofileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.qualityprofile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Qualityprofile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.qualityprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.qualityprofile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.qualityprofile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3QualityprofileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.qualityprofile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3QualityprofileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Qualityprofile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.qualityprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.qualityprofile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.qualityprofile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3QualityprofileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.qualityprofile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3QualityprofileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3QualityprofileMutationKey() {
  return ['api', '/api/v3/qualityprofile', 'POST'] as const
}

export function getPostApiV3QualityprofileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.qualityprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.qualityprofile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.qualityprofile.post>[0]
      options?: Parameters<typeof client.api.v3.qualityprofile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3QualityprofileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.qualityprofile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Qualityprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.qualityprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.qualityprofile.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.qualityprofile.post>[0]
          options?: Parameters<typeof client.api.v3.qualityprofile.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3QualityprofileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3QualityprofileIdQueryKey(
  params: Parameters<typeof client.api.v3.qualityprofile>[0],
) {
  return ['api', '/api/v3/qualityprofile/{id}', params] as const
}

export function getApiV3QualityprofileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.qualityprofile>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3QualityprofileIdQueryKey>
  >({
    queryKey: getApiV3QualityprofileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .qualityprofile(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3QualityprofileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.qualityprofile>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3QualityprofileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV3QualityprofileIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV3QualityprofileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.qualityprofile>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3QualityprofileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV3QualityprofileIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV3QualityprofileIdMutationKey() {
  return ['api', '/api/v3/qualityprofile/{id}', 'PUT'] as const
}

export function getPutApiV3QualityprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.qualityprofile>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3QualityprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.qualityprofile(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3QualityprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.qualityprofile>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3QualityprofileIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV3QualityprofileIdMutationKey() {
  return ['api', '/api/v3/qualityprofile/{id}', 'DELETE'] as const
}

export function getDeleteApiV3QualityprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.qualityprofile>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3QualityprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.qualityprofile(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3QualityprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.qualityprofile>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.qualityprofile>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.qualityprofile>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3QualityprofileIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3QualityprofileSchemaQueryKey() {
  return ['api', '/api/v3/qualityprofile/schema'] as const
}

export function getApiV3QualityprofileSchemaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.qualityprofile.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.qualityprofile.schema.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v3.qualityprofile.schema.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.qualityprofile.schema.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3QualityprofileSchemaQueryKey>
  >({
    queryKey: getApiV3QualityprofileSchemaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.qualityprofile.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3QualityprofileSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.qualityprofile.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.qualityprofile.schema.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.qualityprofile.schema.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3QualityprofileSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.qualityprofile.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3QualityprofileSchemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3QualityprofileSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.qualityprofile.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.qualityprofile.schema.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.qualityprofile.schema.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3QualityprofileSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.qualityprofile.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3QualityprofileSchemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiV3QueueIdMutationKey() {
  return ['api', '/api/v3/queue/{id}', 'DELETE'] as const
}

export function getDeleteApiV3QueueIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.queue>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.queue>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.queue>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.queue>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.queue>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3QueueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.queue(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3QueueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.queue>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.queue>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.queue>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.queue>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.queue>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3QueueIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3QueueBulkMutationKey() {
  return ['api', '/api/v3/queue/bulk', 'DELETE'] as const
}

export function getDeleteApiV3QueueBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.queue.bulk.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.queue.bulk.delete>[0]
      options?: Parameters<typeof client.api.v3.queue.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3QueueBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.queue.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3QueueBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.queue.bulk.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.queue.bulk.delete>[0]
          options?: Parameters<typeof client.api.v3.queue.bulk.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3QueueBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3QueueQueryKey(options?: Parameters<typeof client.api.v3.queue.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/queue', keyArgs] as const
}

export function getApiV3QueueQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.queue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.queue.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.queue.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3QueueQueryKey>
  >({
    queryKey: getApiV3QueueQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.queue.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Queue<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.queue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.queue.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3QueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.queue.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3QueueQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Queue<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.queue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.queue.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3QueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.queue.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3QueueQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3QueueGrabIdMutationKey() {
  return ['api', '/api/v3/queue/grab/{id}', 'POST'] as const
}

export function getPostApiV3QueueGrabIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.queue.grab>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.queue.grab>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.queue.grab>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.queue.grab>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.queue.grab>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3QueueGrabIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.queue.grab(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3QueueGrabId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.queue.grab>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.queue.grab>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.queue.grab>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.queue.grab>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.queue.grab>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3QueueGrabIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3QueueGrabBulkMutationKey() {
  return ['api', '/api/v3/queue/grab/bulk', 'POST'] as const
}

export function getPostApiV3QueueGrabBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.grab.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.queue.grab.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.queue.grab.bulk.post>[0]
      options?: Parameters<typeof client.api.v3.queue.grab.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3QueueGrabBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.queue.grab.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3QueueGrabBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.grab.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.queue.grab.bulk.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.queue.grab.bulk.post>[0]
          options?: Parameters<typeof client.api.v3.queue.grab.bulk.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3QueueGrabBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3QueueDetailsQueryKey(
  options?: Parameters<typeof client.api.v3.queue.details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/queue/details', keyArgs] as const
}

export function getApiV3QueueDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.queue.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.details.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.queue.details.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.queue.details.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3QueueDetailsQueryKey>
  >({
    queryKey: getApiV3QueueDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.queue.details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3QueueDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.queue.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.details.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.queue.details.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3QueueDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.queue.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3QueueDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3QueueDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.queue.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.details.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.queue.details.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3QueueDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.queue.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3QueueDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3QueueStatusQueryKey() {
  return ['api', '/api/v3/queue/status'] as const
}

export function getApiV3QueueStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.queue.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.status.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.queue.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.queue.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3QueueStatusQueryKey>
  >({
    queryKey: getApiV3QueueStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.queue.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3QueueStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.queue.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.queue.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3QueueStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.queue.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3QueueStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3QueueStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.queue.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.queue.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.queue.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3QueueStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.queue.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3QueueStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3ReleaseQueryKey(options?: Parameters<typeof client.api.v3.release.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/release', keyArgs] as const
}

export function getApiV3ReleaseQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.release.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.release.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.release.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.release.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ReleaseQueryKey>
  >({
    queryKey: getApiV3ReleaseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.release.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Release<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.release.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.release.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.release.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ReleaseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.release.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ReleaseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Release<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.release.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.release.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.release.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ReleaseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.release.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ReleaseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3ReleaseMutationKey() {
  return ['api', '/api/v3/release', 'POST'] as const
}

export function getPostApiV3ReleaseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.release.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.release.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.release.post>[0]
      options?: Parameters<typeof client.api.v3.release.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3ReleaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.release.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Release<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.release.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.release.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.release.post>[0]
          options?: Parameters<typeof client.api.v3.release.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3ReleaseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3ReleaseprofileQueryKey() {
  return ['api', '/api/v3/releaseprofile'] as const
}

export function getApiV3ReleaseprofileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.releaseprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.releaseprofile.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.releaseprofile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.releaseprofile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ReleaseprofileQueryKey>
  >({
    queryKey: getApiV3ReleaseprofileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.releaseprofile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Releaseprofile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.releaseprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.releaseprofile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.releaseprofile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ReleaseprofileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.releaseprofile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ReleaseprofileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Releaseprofile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.releaseprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.releaseprofile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.releaseprofile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ReleaseprofileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.releaseprofile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ReleaseprofileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3ReleaseprofileMutationKey() {
  return ['api', '/api/v3/releaseprofile', 'POST'] as const
}

export function getPostApiV3ReleaseprofileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.releaseprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.releaseprofile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.releaseprofile.post>[0]
      options?: Parameters<typeof client.api.v3.releaseprofile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3ReleaseprofileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.releaseprofile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Releaseprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.releaseprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.releaseprofile.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.releaseprofile.post>[0]
          options?: Parameters<typeof client.api.v3.releaseprofile.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3ReleaseprofileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3ReleaseprofileIdQueryKey(
  params: Parameters<typeof client.api.v3.releaseprofile>[0],
) {
  return ['api', '/api/v3/releaseprofile/{id}', params] as const
}

export function getApiV3ReleaseprofileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.releaseprofile>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ReleaseprofileIdQueryKey>
  >({
    queryKey: getApiV3ReleaseprofileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .releaseprofile(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ReleaseprofileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.releaseprofile>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ReleaseprofileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV3ReleaseprofileIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV3ReleaseprofileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.releaseprofile>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ReleaseprofileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV3ReleaseprofileIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV3ReleaseprofileIdMutationKey() {
  return ['api', '/api/v3/releaseprofile/{id}', 'PUT'] as const
}

export function getPutApiV3ReleaseprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.releaseprofile>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ReleaseprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.releaseprofile(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ReleaseprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.releaseprofile>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ReleaseprofileIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV3ReleaseprofileIdMutationKey() {
  return ['api', '/api/v3/releaseprofile/{id}', 'DELETE'] as const
}

export function getDeleteApiV3ReleaseprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.releaseprofile>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3ReleaseprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.releaseprofile(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3ReleaseprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.releaseprofile>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.releaseprofile>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.releaseprofile>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3ReleaseprofileIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV3ReleasePushMutationKey() {
  return ['api', '/api/v3/release/push', 'POST'] as const
}

export function getPostApiV3ReleasePushMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.release.push.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.release.push.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.release.push.post>[0]
      options?: Parameters<typeof client.api.v3.release.push.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3ReleasePushMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.release.push.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3ReleasePush<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.release.push.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.release.push.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.release.push.post>[0]
          options?: Parameters<typeof client.api.v3.release.push.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3ReleasePushMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3RemotepathmappingQueryKey() {
  return ['api', '/api/v3/remotepathmapping'] as const
}

export function getApiV3RemotepathmappingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.remotepathmapping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.remotepathmapping.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.remotepathmapping.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.remotepathmapping.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3RemotepathmappingQueryKey>
  >({
    queryKey: getApiV3RemotepathmappingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.remotepathmapping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Remotepathmapping<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.remotepathmapping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.remotepathmapping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.remotepathmapping.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3RemotepathmappingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.remotepathmapping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3RemotepathmappingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Remotepathmapping<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.remotepathmapping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.remotepathmapping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.remotepathmapping.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3RemotepathmappingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.remotepathmapping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3RemotepathmappingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3RemotepathmappingMutationKey() {
  return ['api', '/api/v3/remotepathmapping', 'POST'] as const
}

export function getPostApiV3RemotepathmappingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.remotepathmapping.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.remotepathmapping.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.remotepathmapping.post>[0]
      options?: Parameters<typeof client.api.v3.remotepathmapping.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3RemotepathmappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.remotepathmapping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Remotepathmapping<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.remotepathmapping.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.remotepathmapping.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.remotepathmapping.post>[0]
          options?: Parameters<typeof client.api.v3.remotepathmapping.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3RemotepathmappingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3RemotepathmappingIdQueryKey(
  params: Parameters<typeof client.api.v3.remotepathmapping>[0],
) {
  return ['api', '/api/v3/remotepathmapping/{id}', params] as const
}

export function getApiV3RemotepathmappingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.remotepathmapping>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3RemotepathmappingIdQueryKey>
  >({
    queryKey: getApiV3RemotepathmappingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .remotepathmapping(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3RemotepathmappingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.remotepathmapping>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3RemotepathmappingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV3RemotepathmappingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV3RemotepathmappingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.remotepathmapping>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3RemotepathmappingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV3RemotepathmappingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV3RemotepathmappingIdMutationKey() {
  return ['api', '/api/v3/remotepathmapping/{id}', 'PUT'] as const
}

export function getPutApiV3RemotepathmappingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.remotepathmapping>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3RemotepathmappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.remotepathmapping(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3RemotepathmappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.remotepathmapping>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3RemotepathmappingIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV3RemotepathmappingIdMutationKey() {
  return ['api', '/api/v3/remotepathmapping/{id}', 'DELETE'] as const
}

export function getDeleteApiV3RemotepathmappingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.remotepathmapping>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3RemotepathmappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.remotepathmapping(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3RemotepathmappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.remotepathmapping>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.remotepathmapping>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3RemotepathmappingIdMutationOptions<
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

export function getApiV3RenameQueryKey(options?: Parameters<typeof client.api.v3.rename.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/rename', keyArgs] as const
}

export function getApiV3RenameQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.rename.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rename.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.rename.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.rename.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3RenameQueryKey>
  >({
    queryKey: getApiV3RenameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.rename.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Rename<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.rename.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rename.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.rename.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3RenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.rename.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3RenameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Rename<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.rename.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rename.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.rename.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3RenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.rename.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3RenameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3RootfolderQueryKey() {
  return ['api', '/api/v3/rootfolder'] as const
}

export function getApiV3RootfolderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.rootfolder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rootfolder.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.rootfolder.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.rootfolder.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3RootfolderQueryKey>
  >({
    queryKey: getApiV3RootfolderQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.rootfolder.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Rootfolder<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.rootfolder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rootfolder.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.rootfolder.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3RootfolderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.rootfolder.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3RootfolderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Rootfolder<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.rootfolder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rootfolder.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.rootfolder.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3RootfolderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.rootfolder.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3RootfolderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3RootfolderMutationKey() {
  return ['api', '/api/v3/rootfolder', 'POST'] as const
}

export function getPostApiV3RootfolderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rootfolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.rootfolder.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.rootfolder.post>[0]
      options?: Parameters<typeof client.api.v3.rootfolder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3RootfolderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.rootfolder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Rootfolder<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rootfolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.rootfolder.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.rootfolder.post>[0]
          options?: Parameters<typeof client.api.v3.rootfolder.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3RootfolderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3RootfolderIdQueryKey(
  params: Parameters<typeof client.api.v3.rootfolder>[0],
) {
  return ['api', '/api/v3/rootfolder/{id}', params] as const
}

export function getApiV3RootfolderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.rootfolder>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.rootfolder>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3RootfolderIdQueryKey>
  >({
    queryKey: getApiV3RootfolderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .rootfolder(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3RootfolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.rootfolder>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3RootfolderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.rootfolder>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3RootfolderIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3RootfolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.rootfolder>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3RootfolderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.rootfolder>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3RootfolderIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiV3RootfolderIdMutationKey() {
  return ['api', '/api/v3/rootfolder/{id}', 'DELETE'] as const
}

export function getDeleteApiV3RootfolderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.rootfolder>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.rootfolder>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.rootfolder>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3RootfolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.rootfolder(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3RootfolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.rootfolder>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.rootfolder>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.rootfolder>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.rootfolder>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3RootfolderIdMutationOptions<TError, TOnMutateResult>(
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

export function getLoggedoutQueryKey() {
  return ['loggedout', '/loggedout'] as const
}

export function getLoggedoutQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.loggedout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.loggedout.get>>['error'], null>,
>(options?: Parameters<typeof client.loggedout.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.loggedout.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLoggedoutQueryKey>
  >({
    queryKey: getLoggedoutQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.loggedout.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLoggedout<
  TData = Extract<Awaited<ReturnType<typeof client.loggedout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.loggedout.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.loggedout.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLoggedoutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.loggedout.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLoggedoutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLoggedout<
  TData = Extract<Awaited<ReturnType<typeof client.loggedout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.loggedout.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.loggedout.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLoggedoutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.loggedout.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLoggedoutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getContentPathQueryKey(params: Parameters<typeof client.content>[0]) {
  return ['content', '/content/{path}', params] as const
}

export function getContentPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.content>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.content>[0],
  options?: Parameters<ReturnType<typeof client.content>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.content>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContentPathQueryKey>
  >({
    queryKey: getContentPathQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .content(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContentPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.content>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.content>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.content>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContentPathQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContentPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.content>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.content>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.content>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContentPathQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPathQueryKey(params: Parameters<typeof client>[0]) {
  return ['{path}', '/{path}', params] as const
}

export function getPathQueryOptions<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(params: Parameters<typeof client>[0], options?: Parameters<ReturnType<typeof client>['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPathQueryKey>
  >({
    queryKey: getPathQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePath<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPathQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePath<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPathQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3SystemStatusQueryKey() {
  return ['api', '/api/v3/system/status'] as const
}

export function getApiV3SystemStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.system.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.status.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.system.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.system.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3SystemStatusQueryKey>
  >({
    queryKey: getApiV3SystemStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.system.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3SystemStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.system.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.system.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3SystemStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.system.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3SystemStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3SystemStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.system.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.system.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3SystemStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.system.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3SystemStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3SystemRoutesQueryKey() {
  return ['api', '/api/v3/system/routes'] as const
}

export function getApiV3SystemRoutesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.system.routes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.routes.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.system.routes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.system.routes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3SystemRoutesQueryKey>
  >({
    queryKey: getApiV3SystemRoutesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.system.routes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3SystemRoutes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.system.routes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.routes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.system.routes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3SystemRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.system.routes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3SystemRoutesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3SystemRoutes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.system.routes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.routes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.system.routes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3SystemRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.system.routes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3SystemRoutesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3SystemRoutesDuplicateQueryKey() {
  return ['api', '/api/v3/system/routes/duplicate'] as const
}

export function getApiV3SystemRoutesDuplicateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.system.routes.duplicate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.system.routes.duplicate.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v3.system.routes.duplicate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.system.routes.duplicate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3SystemRoutesDuplicateQueryKey>
  >({
    queryKey: getApiV3SystemRoutesDuplicateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.system.routes.duplicate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3SystemRoutesDuplicate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.system.routes.duplicate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.system.routes.duplicate.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.system.routes.duplicate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3SystemRoutesDuplicateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.system.routes.duplicate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3SystemRoutesDuplicateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3SystemRoutesDuplicate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.system.routes.duplicate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v3.system.routes.duplicate.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.system.routes.duplicate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3SystemRoutesDuplicateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.system.routes.duplicate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3SystemRoutesDuplicateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3SystemShutdownMutationKey() {
  return ['api', '/api/v3/system/shutdown', 'POST'] as const
}

export function getPostApiV3SystemShutdownMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.shutdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.system.shutdown.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.system.shutdown.post>[0]
      options?: Parameters<typeof client.api.v3.system.shutdown.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3SystemShutdownMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.system.shutdown.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3SystemShutdown<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.shutdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.system.shutdown.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v3.system.shutdown.post>[0]
          options?: Parameters<typeof client.api.v3.system.shutdown.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3SystemShutdownMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3SystemRestartMutationKey() {
  return ['api', '/api/v3/system/restart', 'POST'] as const
}

export function getPostApiV3SystemRestartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.restart.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.system.restart.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v3.system.restart.post>[0]
      options?: Parameters<typeof client.api.v3.system.restart.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3SystemRestartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.system.restart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3SystemRestart<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.restart.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.system.restart.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v3.system.restart.post>[0]
          options?: Parameters<typeof client.api.v3.system.restart.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3SystemRestartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3TagQueryKey() {
  return ['api', '/api/v3/tag'] as const
}

export function getApiV3TagQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.tag.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.tag.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.tag.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.tag.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3TagQueryKey>
  >({
    queryKey: getApiV3TagQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.tag.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Tag<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.tag.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.tag.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.tag.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3TagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.tag.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3TagQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Tag<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.tag.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.tag.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.tag.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3TagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.tag.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3TagQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3TagMutationKey() {
  return ['api', '/api/v3/tag', 'POST'] as const
}

export function getPostApiV3TagMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.tag.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.tag.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.tag.post>[0]
      options?: Parameters<typeof client.api.v3.tag.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3TagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.tag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Tag<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.tag.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.tag.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.tag.post>[0]
          options?: Parameters<typeof client.api.v3.tag.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3TagMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3TagIdQueryKey(params: Parameters<typeof client.api.v3.tag>[0]) {
  return ['api', '/api/v3/tag/{id}', params] as const
}

export function getApiV3TagIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v3.tag>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.tag>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3TagIdQueryKey>
  >({
    queryKey: getApiV3TagIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3
        .tag(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3TagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v3.tag>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3TagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.tag>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3TagIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3TagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v3.tag>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3TagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.tag>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3TagIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV3TagIdMutationKey() {
  return ['api', '/api/v3/tag/{id}', 'PUT'] as const
}

export function getPutApiV3TagIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.tag>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.tag>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.tag>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3TagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.tag(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3TagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.tag>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.tag>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.tag>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3TagIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3TagIdMutationKey() {
  return ['api', '/api/v3/tag/{id}', 'DELETE'] as const
}

export function getDeleteApiV3TagIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.tag>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.tag>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.tag>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3TagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.tag(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3TagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.tag>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.tag>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v3.tag>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.tag>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV3TagIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3TagDetailQueryKey() {
  return ['api', '/api/v3/tag/detail'] as const
}

export function getApiV3TagDetailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.tag.detail.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.tag.detail.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.tag.detail.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.tag.detail.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3TagDetailQueryKey>
  >({
    queryKey: getApiV3TagDetailQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.tag.detail.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3TagDetail<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.tag.detail.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.tag.detail.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.tag.detail.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3TagDetailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.tag.detail.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3TagDetailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3TagDetail<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.tag.detail.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.tag.detail.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.tag.detail.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3TagDetailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.tag.detail.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3TagDetailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3TagDetailIdQueryKey(
  params: Parameters<typeof client.api.v3.tag.detail>[0],
) {
  return ['api', '/api/v3/tag/detail/{id}', params] as const
}

export function getApiV3TagDetailIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.tag.detail>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.tag.detail>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.tag.detail>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.tag.detail>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.tag.detail>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3TagDetailIdQueryKey>
  >({
    queryKey: getApiV3TagDetailIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.tag
        .detail(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3TagDetailId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.tag.detail>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.tag.detail>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.tag.detail>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.tag.detail>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3TagDetailIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.tag.detail>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3TagDetailIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3TagDetailId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.tag.detail>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.tag.detail>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.tag.detail>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.tag.detail>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3TagDetailIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.tag.detail>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3TagDetailIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3SystemTaskQueryKey() {
  return ['api', '/api/v3/system/task'] as const
}

export function getApiV3SystemTaskQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.system.task.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.task.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.system.task.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.system.task.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3SystemTaskQueryKey>
  >({
    queryKey: getApiV3SystemTaskQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.system.task.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3SystemTask<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.system.task.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.task.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.system.task.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3SystemTaskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.system.task.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3SystemTaskQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3SystemTask<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.system.task.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.system.task.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.system.task.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3SystemTaskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.system.task.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3SystemTaskQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3SystemTaskIdQueryKey(
  params: Parameters<typeof client.api.v3.system.task>[0],
) {
  return ['api', '/api/v3/system/task/{id}', params] as const
}

export function getApiV3SystemTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.system.task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.system.task>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.system.task>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.system.task>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.system.task>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3SystemTaskIdQueryKey>
  >({
    queryKey: getApiV3SystemTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.system
        .task(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3SystemTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.system.task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.system.task>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.system.task>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.system.task>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3SystemTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.system.task>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3SystemTaskIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3SystemTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.system.task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.system.task>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.system.task>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.system.task>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3SystemTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.system.task>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3SystemTaskIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3ConfigUiIdQueryKey(params: Parameters<typeof client.api.v3.config.ui>[0]) {
  return ['api', '/api/v3/config/ui/{id}', params] as const
}

export function getApiV3ConfigUiIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.ui>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.config.ui>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ConfigUiIdQueryKey>
  >({
    queryKey: getApiV3ConfigUiIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.config
        .ui(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ConfigUiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.ui>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigUiIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.ui>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ConfigUiIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3ConfigUiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.config.ui>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigUiIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.config.ui>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ConfigUiIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV3ConfigUiIdMutationKey() {
  return ['api', '/api/v3/config/ui/{id}', 'PUT'] as const
}

export function getPutApiV3ConfigUiIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v3.config.ui>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.config.ui>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.config.ui>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3ConfigUiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.config.ui(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3ConfigUiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v3.config.ui>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.config.ui>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v3.config.ui>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v3.config.ui>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3ConfigUiIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3ConfigUiQueryKey() {
  return ['api', '/api/v3/config/ui'] as const
}

export function getApiV3ConfigUiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.config.ui.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.ui.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.config.ui.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.config.ui.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ConfigUiQueryKey>
  >({
    queryKey: getApiV3ConfigUiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.config.ui.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3ConfigUi<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.config.ui.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.ui.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.config.ui.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigUiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.ui.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ConfigUiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3ConfigUi<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.config.ui.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.ui.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.config.ui.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigUiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.ui.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ConfigUiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3UpdateQueryKey() {
  return ['api', '/api/v3/update'] as const
}

export function getApiV3UpdateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.update.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.update.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.update.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.update.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3UpdateQueryKey>
  >({
    queryKey: getApiV3UpdateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.update.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Update<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.update.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.update.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.update.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3UpdateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.update.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3UpdateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Update<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.update.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.update.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.update.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3UpdateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.update.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3UpdateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3LogFileUpdateQueryKey() {
  return ['api', '/api/v3/log/file/update'] as const
}

export function getApiV3LogFileUpdateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.log.file.update.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.log.file.update.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.log.file.update.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.log.file.update.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3LogFileUpdateQueryKey>
  >({
    queryKey: getApiV3LogFileUpdateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.log.file.update.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3LogFileUpdate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.log.file.update.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.log.file.update.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.log.file.update.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3LogFileUpdateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.log.file.update.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3LogFileUpdateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3LogFileUpdate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.log.file.update.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.log.file.update.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.log.file.update.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3LogFileUpdateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.log.file.update.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3LogFileUpdateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3LogFileUpdateFilenameQueryKey(
  params: Parameters<typeof client.api.v3.log.file.update>[0],
) {
  return ['api', '/api/v3/log/file/update/{filename}', params] as const
}

export function getApiV3LogFileUpdateFilenameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file.update>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file.update>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.log.file.update>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.log.file.update>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file.update>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3LogFileUpdateFilenameQueryKey>
  >({
    queryKey: getApiV3LogFileUpdateFilenameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.log.file
        .update(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3LogFileUpdateFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file.update>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file.update>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.log.file.update>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file.update>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3LogFileUpdateFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.log.file.update>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV3LogFileUpdateFilenameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV3LogFileUpdateFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file.update>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file.update>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.log.file.update>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v3.log.file.update>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3LogFileUpdateFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.log.file.update>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV3LogFileUpdateFilenameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
