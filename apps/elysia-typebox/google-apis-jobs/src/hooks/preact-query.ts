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

export function getV3p1beta1Key() {
  return ['v3p1beta1'] as const
}

export function getV3p1beta1NameQueryKey(params: Parameters<typeof client.v3p1beta1>[0]) {
  return ['v3p1beta1', '/v3p1beta1/{name}', params] as const
}

export function getV3p1beta1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3p1beta1>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3p1beta1NameQueryKey>
  >({
    queryKey: getV3p1beta1NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3p1beta1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3p1beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3p1beta1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3p1beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3p1beta1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3p1beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3p1beta1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3p1beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3p1beta1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV3p1beta1NameMutationKey() {
  return ['v3p1beta1', '/v3p1beta1/{name}', 'DELETE'] as const
}

export function getDeleteV3p1beta1NameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3p1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3p1beta1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3p1beta1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3p1beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3p1beta1(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3p1beta1Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v3p1beta1>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v3p1beta1>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV3p1beta1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV3p1beta1NameMutationKey() {
  return ['v3p1beta1', '/v3p1beta1/{name}', 'PATCH'] as const
}

export function getPatchV3p1beta1NameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3p1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3p1beta1>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v3p1beta1>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV3p1beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3p1beta1(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV3p1beta1Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3p1beta1>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v3p1beta1>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV3p1beta1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV3p1beta1ParentClientEventsMutationKey() {
  return ['v3p1beta1', '/v3p1beta1/{parent}/clientEvents', 'POST'] as const
}

export function getPostV3p1beta1ParentClientEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['clientEvents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3p1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['clientEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3p1beta1>['clientEvents']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3p1beta1>['clientEvents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3p1beta1ParentClientEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3p1beta1(params).clientEvents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3p1beta1ParentClientEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['clientEvents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['clientEvents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3p1beta1>['clientEvents']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v3p1beta1>['clientEvents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3p1beta1ParentClientEventsMutationOptions<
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

export function getV3p1beta1ParentCompaniesQueryKey(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3p1beta1>['companies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3p1beta1', '/v3p1beta1/{parent}/companies', params, keyArgs] as const
}

export function getV3p1beta1ParentCompaniesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['companies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['companies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3p1beta1>['companies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['companies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3p1beta1ParentCompaniesQueryKey>
  >({
    queryKey: getV3p1beta1ParentCompaniesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3p1beta1(params)
        .companies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3p1beta1ParentCompanies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['companies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['companies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['companies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3p1beta1ParentCompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3p1beta1>['companies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3p1beta1ParentCompaniesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3p1beta1ParentCompanies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['companies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['companies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['companies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3p1beta1ParentCompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3p1beta1>['companies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3p1beta1ParentCompaniesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV3p1beta1ParentCompaniesMutationKey() {
  return ['v3p1beta1', '/v3p1beta1/{parent}/companies', 'POST'] as const
}

export function getPostV3p1beta1ParentCompaniesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['companies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3p1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['companies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3p1beta1>['companies']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3p1beta1>['companies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3p1beta1ParentCompaniesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3p1beta1(params).companies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3p1beta1ParentCompanies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['companies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['companies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3p1beta1>['companies']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v3p1beta1>['companies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3p1beta1ParentCompaniesMutationOptions<TError, TOnMutateResult>(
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

export function getV3p1beta1ParentJobsQueryKey(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3p1beta1', '/v3p1beta1/{parent}/jobs', params, keyArgs] as const
}

export function getV3p1beta1ParentJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3p1beta1ParentJobsQueryKey>
  >({
    queryKey: getV3p1beta1ParentJobsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3p1beta1(params)
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3p1beta1ParentJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3p1beta1ParentJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3p1beta1ParentJobsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3p1beta1ParentJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3p1beta1ParentJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3p1beta1ParentJobsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV3p1beta1ParentJobsMutationKey() {
  return ['v3p1beta1', '/v3p1beta1/{parent}/jobs', 'POST'] as const
}

export function getPostV3p1beta1ParentJobsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3p1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3p1beta1>['jobs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3p1beta1ParentJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3p1beta1(params).jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3p1beta1ParentJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3p1beta1>['jobs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3p1beta1ParentJobsMutationOptions<TError, TOnMutateResult>(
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

export function getPostV3p1beta1ParentJobsBatchDeleteMutationKey() {
  return ['v3p1beta1', '/v3p1beta1/{parent}/jobs:batchDelete', 'POST'] as const
}

export function getPostV3p1beta1ParentJobsBatchDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs:batchDelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3p1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs:batchDelete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:batchDelete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:batchDelete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3p1beta1ParentJobsBatchDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3p1beta1(params)['jobs:batchDelete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3p1beta1ParentJobsBatchDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs:batchDelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs:batchDelete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:batchDelete']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:batchDelete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3p1beta1ParentJobsBatchDeleteMutationOptions<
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

export function getPostV3p1beta1ParentJobsSearchMutationKey() {
  return ['v3p1beta1', '/v3p1beta1/{parent}/jobs:search', 'POST'] as const
}

export function getPostV3p1beta1ParentJobsSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs:search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3p1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs:search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:search']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3p1beta1ParentJobsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3p1beta1(params)['jobs:search'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3p1beta1ParentJobsSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs:search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs:search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:search']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:search']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3p1beta1ParentJobsSearchMutationOptions<TError, TOnMutateResult>(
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

export function getPostV3p1beta1ParentJobsSearchForAlertMutationKey() {
  return ['v3p1beta1', '/v3p1beta1/{parent}/jobs:searchForAlert', 'POST'] as const
}

export function getPostV3p1beta1ParentJobsSearchForAlertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3p1beta1>['jobs:searchForAlert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3p1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs:searchForAlert']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:searchForAlert']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:searchForAlert']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3p1beta1ParentJobsSearchForAlertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v3p1beta1(params)
        ['jobs:searchForAlert'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3p1beta1ParentJobsSearchForAlert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3p1beta1>['jobs:searchForAlert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs:searchForAlert']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:searchForAlert']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v3p1beta1>['jobs:searchForAlert']['post']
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
  const mutationDefaults = getPostV3p1beta1ParentJobsSearchForAlertMutationOptions<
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
