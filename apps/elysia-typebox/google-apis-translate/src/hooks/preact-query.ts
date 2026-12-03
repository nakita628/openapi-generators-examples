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

export function getV3beta1Key() {
  return ['v3beta1'] as const
}

export function getV3beta1NameQueryKey(params: Parameters<typeof client.v3beta1>[0]) {
  return ['v3beta1', '/v3beta1/{name}', params] as const
}

export function getV3beta1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1NameQueryKey>
  >({
    queryKey: getV3beta1NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3beta1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3beta1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV3beta1NameMutationKey() {
  return ['v3beta1', '/v3beta1/{name}', 'DELETE'] as const
}

export function getDeleteV3beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3beta1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3beta1(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v3beta1>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v3beta1>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV3beta1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3beta1NameLocationsQueryKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{name}/locations', params, keyArgs] as const
}

export function getV3beta1NameLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['locations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1NameLocationsQueryKey>
  >({
    queryKey: getV3beta1NameLocationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3beta1NameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1NameLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3beta1NameLocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3beta1NameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1NameLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3beta1NameLocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3beta1NameOperationsQueryKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{name}/operations', params, keyArgs] as const
}

export function getV3beta1NameOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1NameOperationsQueryKey>
  >({
    queryKey: getV3beta1NameOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3beta1NameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1NameOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3beta1NameOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3beta1NameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1NameOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3beta1NameOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3beta1ParentGlossariesQueryKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['glossaries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/glossaries', params, keyArgs] as const
}

export function getV3beta1ParentGlossariesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['glossaries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['glossaries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['glossaries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['glossaries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1ParentGlossariesQueryKey>
  >({
    queryKey: getV3beta1ParentGlossariesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .glossaries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3beta1ParentGlossaries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['glossaries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['glossaries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['glossaries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentGlossariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['glossaries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3beta1ParentGlossariesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3beta1ParentGlossaries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['glossaries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['glossaries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['glossaries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentGlossariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['glossaries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3beta1ParentGlossariesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV3beta1ParentGlossariesMutationKey() {
  return ['v3beta1', '/v3beta1/{parent}/glossaries', 'POST'] as const
}

export function getPostV3beta1ParentGlossariesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['glossaries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['glossaries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3beta1>['glossaries']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['glossaries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3beta1ParentGlossariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3beta1(params).glossaries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3beta1ParentGlossaries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['glossaries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['glossaries']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3beta1>['glossaries']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v3beta1>['glossaries']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3beta1ParentGlossariesMutationOptions<TError, TOnMutateResult>(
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

export function getV3beta1ParentSupportedLanguagesQueryKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['supportedLanguages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/supportedLanguages', params, keyArgs] as const
}

export function getV3beta1ParentSupportedLanguagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['supportedLanguages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['supportedLanguages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['supportedLanguages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['supportedLanguages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1ParentSupportedLanguagesQueryKey>
  >({
    queryKey: getV3beta1ParentSupportedLanguagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .supportedLanguages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3beta1ParentSupportedLanguages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['supportedLanguages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['supportedLanguages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['supportedLanguages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentSupportedLanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['supportedLanguages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3beta1ParentSupportedLanguagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3beta1ParentSupportedLanguages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['supportedLanguages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['supportedLanguages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['supportedLanguages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentSupportedLanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['supportedLanguages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3beta1ParentSupportedLanguagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
