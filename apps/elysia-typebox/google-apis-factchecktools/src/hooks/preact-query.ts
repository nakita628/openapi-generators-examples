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

export function getV1alpha1Key() {
  return ['v1alpha1'] as const
}

export function getV1alpha1ClaimsSearchQueryKey(
  options?: Parameters<(typeof client.v1alpha1)['claims:search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/claims:search', keyArgs] as const
}

export function getV1alpha1ClaimsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1alpha1)['claims:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['claims:search']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1alpha1)['claims:search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1alpha1)['claims:search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha1ClaimsSearchQueryKey>
  >({
    queryKey: getV1alpha1ClaimsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1alpha1['claims:search'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1alpha1ClaimsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1alpha1)['claims:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['claims:search']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1alpha1)['claims:search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1ClaimsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1alpha1)['claims:search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1alpha1ClaimsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1alpha1ClaimsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1alpha1)['claims:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['claims:search']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1alpha1)['claims:search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1ClaimsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1alpha1)['claims:search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1alpha1ClaimsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1alpha1PagesQueryKey(
  options?: Parameters<typeof client.v1alpha1.pages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/pages', keyArgs] as const
}

export function getV1alpha1PagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1alpha1.pages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1alpha1.pages.get>>['error'], null>,
>(options?: Parameters<typeof client.v1alpha1.pages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1alpha1.pages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha1PagesQueryKey>
  >({
    queryKey: getV1alpha1PagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1alpha1.pages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1alpha1Pages<
  TData = Extract<Awaited<ReturnType<typeof client.v1alpha1.pages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1alpha1.pages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1alpha1.pages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1PagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1alpha1.pages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1alpha1PagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1alpha1Pages<
  TData = Extract<Awaited<ReturnType<typeof client.v1alpha1.pages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1alpha1.pages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1alpha1.pages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1PagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1alpha1.pages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1alpha1PagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1alpha1PagesMutationKey() {
  return ['v1alpha1', '/v1alpha1/pages', 'POST'] as const
}

export function getPostV1alpha1PagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1alpha1.pages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1alpha1.pages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1alpha1.pages.post>[0]
      options?: Parameters<typeof client.v1alpha1.pages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1PagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1.pages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1Pages<
  TError = Exclude<Awaited<ReturnType<typeof client.v1alpha1.pages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1alpha1.pages.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1alpha1.pages.post>[0]
          options?: Parameters<typeof client.v1alpha1.pages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1alpha1PagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1alpha1NameQueryKey(params: Parameters<typeof client.v1alpha1>[0]) {
  return ['v1alpha1', '/v1alpha1/{name}', params] as const
}

export function getV1alpha1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha1NameQueryKey>
  >({
    queryKey: getV1alpha1NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1alpha1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1alpha1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1alpha1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1alpha1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1alpha1NameMutationKey() {
  return ['v1alpha1', '/v1alpha1/{name}', 'PUT'] as const
}

export function getPutV1alpha1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1alpha1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1alpha1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1alpha1>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha1>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1alpha1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1alpha1NameMutationKey() {
  return ['v1alpha1', '/v1alpha1/{name}', 'DELETE'] as const
}

export function getDeleteV1alpha1NameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1alpha1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1alpha1Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1alpha1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
